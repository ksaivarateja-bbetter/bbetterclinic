/** Reuse the existing Google queue and loader; never replace conversion tracking. */
export function googleTagScript(ids: string[], hasGtm = false) {
  const uniqueIds = [...new Set(ids.filter((id) => /^(G|GT|AW)-[A-Z0-9]+$/.test(id)))];
  if (!uniqueIds.length && !hasGtm) return [];
  return [{
    children: `(function(w,d,ids,hasGtm){
      w.dataLayer=w.dataLayer||[];
      if(typeof w.gtag!=='function'){
        w.gtag=function(){w.dataLayer.push(arguments);};
        w.gtag('js',new Date());
      }
      if(!hasGtm&&ids.length&&!d.querySelector('script[src*="googletagmanager.com/gtag/js"],script[src*="googletagmanager.com/gtm.js"]')){
        var s=d.createElement('script');s.async=true;
        s.src='https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(ids[0]);
        d.head.appendChild(s);
      }
      ids.forEach(function(id){
        if(!w.dataLayer.some(function(entry){return entry&&entry[0]==='config'&&entry[1]===id;})){
          w.gtag('config',id,{anonymize_ip:true});
        }
      });
    })(window,document,${JSON.stringify(uniqueIds)},${JSON.stringify(hasGtm)});`,
  }];
}