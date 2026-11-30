const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const root = path.resolve(__dirname, '..');
const {locales,messages} = require('../data/translations.json');
const projects = require('../data/projects.json');
const read = file => fs.readFileSync(path.join(root,file),'utf8');
const escape = value => String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const route = (lang,page) => `${lang === 'zh-CN' ? '/' : '/' + lang + '/'}${page === 'projects' ? 'projects.html' : ''}`;
assert.equal(locales.length,7);
assert.equal(locales.find(locale=>locale.code==='zh-CN').label,'简体中文');
assert.equal(projects.length,10);
assert(projects.some(project => project.i18nKey === 10 && project.url === 'https://baipin.pw/projects/baiglass.html'));
assert.equal(projects.filter(project=>project.status==='inactive').length,3);
assert.equal(new Set(projects.map(project=>project.i18nKey)).size,projects.length);
projects.forEach(project => assert(fs.existsSync(path.join(root, project.image)), 'Missing project image: ' + project.image));
for(const locale of locales) {
    const lang=locale.code;
    assert.deepEqual(Object.keys(messages[lang]).sort(),Object.keys(messages['zh-CN']).sort());
    for(const page of ['home','projects']) {
        const file=(lang==='zh-CN'?'':lang+'/')+(page==='home'?'index.html':'projects.html');
        const html=read(file);
        assert(html.includes(`<html lang="${lang}">`));
        assert(html.includes(`<title>${escape(messages[lang][page==='home'?'home_title':'projects_title'])}</title>`));
        assert(html.includes(`<link rel="canonical" href="https://baipon.com${route(lang,page)}">`));
        assert.equal((html.match(/<link rel="alternate"/g)||[]).length,8);
        assert.equal((html.match(/aria-current="page"/g)||[]).length,1);
        assert(!/undefined|简体中文（大陆）|BAIPIN_I18N|renderHomepageProjects|localStorage\.getItem\('lang'\)|<!-- (?:HOME_PROJECTS|PROJECT_LIST) -->/.test(html));
        assert(!html.includes('src="/i18n.js"'));
        assert(html.includes('<mdui-dropdown class="language-picker" placement="bottom-end">'));
        assert(html.includes('selects="single" value="' + lang + '"'));
        assert.equal((html.match(/<mdui-menu-item /g) || []).length, locales.length);
        assert(!html.includes('<details class="language-picker">'));
        for(const other of locales) {
            const url=route(other.code,page);
            assert(html.includes(`<link rel="alternate" hreflang="${other.hreflang || other.code}" href="https://baipon.com${url}">`));
            assert(html.includes(`<a href="${url}" lang="${other.code}"`));
            assert(html.includes(`<mdui-menu-item href="${url}" lang="${other.code}"`));
        }
        for(const project of projects) {
            for(const key of [`p${project.i18nKey}_title`,`p${project.i18nKey}_desc`]) {
                assert(messages[lang][key],`${lang}:${key} missing`);
                assert(html.includes(escape(messages[lang][key])),`${file}:${key} not statically rendered`);
            }
            if(project.status==='active') assert(html.includes(`href="${project.url}"`));
            else if(project.url !== '#') assert(!html.includes(`href="${project.url}"`));
        }
        assert.equal((html.match(/aria-disabled="true"/g)||[]).length,3);
        assert.equal((html.match(page==='home'?/data-project-title/g:/<h4 data-i18n="p\d+_title"/g)||[]).length,projects.length);
        for(const [,src] of html.matchAll(/(?:src|href)="(\/[^"#?]*)/g)) {
            const target=path.join(root,src);
            assert(fs.existsSync(target),`${file}: missing local target ${src}`);
        }
        for(const [,attrs,script] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)) {
            if(attrs.includes('application/ld+json')) {
                const structured=JSON.parse(script);
                assert.equal(structured.inLanguage,lang);
                assert.equal(structured.mainEntity.itemListElement.length,projects.filter(project=>project.status==='active').length);
            } else if(!attrs.includes('src=')) new vm.Script(script,{filename:file});
        }
    }
}
const sitemap=read('sitemap.xml');
assert.equal((sitemap.match(/<loc>/g)||[]).length,14);
for(const locale of locales) for(const page of ['home','projects']) assert(sitemap.includes(`<loc>https://baipon.com${route(locale.code,page)}</loc>`));
assert(read('robots.txt').includes('Sitemap: https://baipon.com/sitemap.xml'));
console.log('PASS: all 14 localized pages have ten statically translated projects, Material Design language menus, working locale/asset links, canonical URLs, reciprocal hreflang, valid structured data and sitemap.');
