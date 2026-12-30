/** Runs before first paint so the page never flashes the wrong theme. */
export const themeScript = `(()=>{let t;try{t=localStorage.getItem("suncart.theme")}catch{}t??=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.dataset.theme=t;document.documentElement.dataset.js=""})()`;
