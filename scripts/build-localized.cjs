// Source files live in data/ and scripts/templates/. Generated HTML is committed for static hosting.
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const {locales, messages} = JSON.parse(fs.readFileSync(path.join(root, 'data/translations.json'), 'utf8'));
const projects = JSON.parse(fs.readFileSync(path.join(root, 'data/projects.json'), 'utf8'));
const site = 'https://baipon.com';
const check = process.argv.includes('--check');
const escape = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const route = (lang, page) => `${lang === 'zh-CN' ? '/' : '/' + lang + '/'}${page === 'projects' ? 'projects.html' : ''}`;
const json = value => JSON.stringify(value).replace(/</g, '\\u003c');
const outputs = new Map();
function output(file, text) { outputs.set(file, text.replace(/\r\n/g, '\n')); }
function projectText(lang, project) {
    const strings = messages[lang];
    const title = strings[`p${project.i18nKey}_title`];
    const description = strings[`p${project.i18nKey}_desc`];
    if (!title || !description) throw Error(`Missing ${lang} translation for project ${project.i18nKey}`);
    return {title, description};
}
function homeCard(lang, project) {
    const {title, description} = projectText(lang, project);
    const active = project.status === 'active';
    const tag = active ? 'a' : 'div';
    const attrs = active ? `href="${escape(project.url)}" target="_blank" rel="noopener noreferrer"` : 'aria-disabled="true"';
    return `            <${tag} class="project-showcase-card${active ? '' : ' is-inactive'}" ${attrs} aria-label="${escape(title)}">
                <div class="project-showcase-image" style="background-image: url('/${escape(project.image)}'); background-position: ${escape(project.imagePosition)};">
                    <span class="project-showcase-icon"><mdui-icon name="${escape(project.icon)}"></mdui-icon></span>
                </div>
                <div class="project-showcase-content">
                    <h3 data-project-title>${escape(title)}</h3>
                    <p data-project-description>${escape(description)}</p>
                    <span class="project-showcase-link">${escape(messages[lang][active ? 'project_visit' : 'project_unavailable'])} <mdui-icon name="${active ? 'arrow_forward' : 'block'}" style="font-size: 18px;"></mdui-icon></span>
                </div>
            </${tag}>`;
}
function listCard(lang, project) {
    const {title, description} = projectText(lang, project);
    const active = project.status === 'active';
    const tag = active ? 'a' : 'div';
    const attrs = active ? `href="${escape(project.url)}"` : 'aria-disabled="true"';
    return `            <${tag} ${attrs} class="project-link-item${active ? '' : ' card-disabled'}">
                <div class="project-icon"><mdui-icon name="${escape(project.icon)}"></mdui-icon></div>
                <div class="project-text">
                    <h4 data-i18n="p${project.i18nKey}_title">${escape(title)}</h4>
                    <p data-i18n="p${project.i18nKey}_desc">${escape(description)}</p>
                </div>
            </${tag}>`;
}
for (const {code:lang} of locales) {
    if (!messages[lang]) throw Error(`Missing locale ${lang}`);
    const t = key => {
        if (!messages[lang][key]) throw Error(`Missing ${lang}:${key}`);
        return messages[lang][key];
    };
    for (const page of ['home','projects']) {
        let html = fs.readFileSync(path.join(root,'scripts/templates',page === 'home' ? 'index.html' : 'projects.html'),'utf8');
        html = html.replace('<html lang="zh-CN">', `<html lang="${lang}">`);
        html = html.replace(/<title>[^<]*<\/title>/, `<title>${escape(t(page === 'home' ? 'home_title' : 'projects_title'))}</title>`);
        html = html.replaceAll('href="projects.html"', `href="${route(lang, 'projects')}"`);
        html = html.replaceAll('/index.html', route(lang,'home'));
        html = html.replace(/src="(?!https?:|\/)([^"]+)"/g, 'src="/$1"');
        const picker = `<mdui-dropdown class="language-picker" placement="bottom-end">
            <mdui-button-icon slot="trigger" icon="translate" aria-label="${escape(t('language'))}" title="${escape(t('language'))}"></mdui-button-icon>
            <mdui-menu class="language-options" selects="single" value="${lang}" aria-label="${escape(t('language'))}">
${locales.map(locale => `                <mdui-menu-item href="${route(locale.code,page)}" lang="${locale.code}" hreflang="${locale.hreflang || locale.code}" value="${locale.code}"${locale.code === lang ? ' aria-current="page"' : ''}>${escape(locale.label)}</mdui-menu-item>`).join('\n')}
            </mdui-menu>
        </mdui-dropdown>
        <noscript><nav class="language-fallback" aria-label="${escape(t('language'))}">
${locales.map(locale => `            <a href="${route(locale.code,page)}" lang="${locale.code}" hreflang="${locale.hreflang || locale.code}">${escape(locale.label)}</a>`).join('\n')}
        </nav></noscript>`;
        html = html.replace('<!-- LANGUAGE_PICKER -->',picker);
        html = html.replace('<!-- HOME_PROJECTS -->', projects.map(project=>homeCard(lang,project)).join('\n'));
        html = html.replace('<!-- PROJECT_LIST -->',projects.map(project=>listCard(lang,project)).join('\n\n'));
        html = html.replace(/<([\w-]+)\b([^>]*\bdata-i18n="([^"]+)"[^>]*)>[\s\S]*?<\/\1>/g, (_,tag,attrs,key)=>`<${tag}${attrs}>${escape(t(key))}</${tag}>`);
        html = html.replace(/<[\w-]+\b[^>]*\bdata-i18n-label="[^"]+"[^>]*>/g, tag => {
            const key = tag.match(/data-i18n-label="([^"]+)"/)[1];
            return tag.replace(/\s(?:title|aria-label)="[^"]*"/g,'').replace(/>$/,` title="${escape(t(key))}" aria-label="${escape(t(key))}">`);
        });
        html = html.replaceAll('{{feed_error}}',escape(t('feed_error')));
        const title = t(page === 'home' ? 'home_title' : 'projects_title');
        const description = t(page === 'home' ? 'hero_desc' : 'showcase_desc');
        const canonical = site + route(lang,page);
        const structured = {'@context':'https://schema.org','@type':'CollectionPage',name:title,description,url:canonical,inLanguage:lang,
            mainEntity:{'@type':'ItemList',itemListElement:projects.filter(project=>project.status==='active').map((project,index)=>{
                const text=projectText(lang,project);
                return {'@type':'ListItem',position:index+1,item:{'@type':'WebSite',name:text.title,description:text.description,url:project.url}};
            })}};
        html = html.replace('<!-- SEO_METADATA -->', `<meta name="description" content="${escape(description)}">
    <link rel="canonical" href="${canonical}">
${locales.map(locale=>`    <link rel="alternate" hreflang="${locale.hreflang || locale.code}" href="${site + route(locale.code,page)}">`).join('\n')}
    <link rel="alternate" hreflang="x-default" href="${site + route('zh-CN',page)}">
    <meta property="og:type" content="website">
    <meta property="og:title" content="${escape(title)}">
    <meta property="og:description" content="${escape(description)}">
    <meta property="og:url" content="${canonical}">
    <meta property="og:image" content="${site}/home.jpg">
    <script type="application/ld+json">${json(structured)}</script>`);
        if (/<!-- (?:LANGUAGE_PICKER|HOME_PROJECTS|PROJECT_LIST|SEO_METADATA) -->|\{\{feed_error\}\}/.test(html)) throw Error('Unresolved template placeholder');
        output((lang === 'zh-CN' ? '' : lang + '/') + (page === 'home' ? 'index.html' : 'projects.html'),html);
    }
}
const urls = locales.flatMap(locale=>['home','projects'].map(page=>({lang:locale.code,page})));
output('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.map(({lang,page})=>`  <url>
    <loc>${site + route(lang,page)}</loc>
${[...locales.map(locale=>({code:locale.hreflang || locale.code,url:site + route(locale.code,page)})),{code:'x-default',url:site+route('zh-CN',page)}].map(alternate=>`    <xhtml:link rel="alternate" hreflang="${alternate.code}" href="${alternate.url}" />`).join('\n')}
  </url>`).join('\n')}
</urlset>\n`);
output('robots.txt',`User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n`);
for (const [file,text] of outputs) {
    const target=path.join(root,file);
    if(check) {
        if(!fs.existsSync(target) || fs.readFileSync(target,'utf8').replace(/\r\n/g,'\n') !== text) throw Error(`Generated output is out of date: ${file}`);
    } else {
        fs.mkdirSync(path.dirname(target),{recursive:true});
        fs.writeFileSync(target,text,'utf8');
    }
}
console.log(`${check ? 'Verified' : 'Generated'} ${outputs.size} static files for ${locales.length} languages.`);
