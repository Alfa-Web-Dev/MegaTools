var e=document.getElementById(`favoriteToolsContainer`),t=JSON.parse(window.localStorage.getItem(`omt_favorite_tools`))||[],n=``;t.length>0?t.forEach(e=>{let{slug:t=``,logo:i=``,name:a=``}=e;n+=`<a href="/${t}" class="flex border items-center rounded-md cursor-pointer transition duration-500 shadow-sm hover:shadow-md hover:shadow-primary-400">
                <div class="w-16 p-2 shrink-0">
                    <img src="/tools/${t}/${i}" alt="${a}" class="h-12 w-12">
                </div>
                <div class="p-2 line-clamp-2">
                    <p class="font-semibold">${r(a)}</p>
                    <p class="text-gray-600 text-sm">${r(a)}</p>
                </div>
            </a>`}):n+=`<p>Your favorites list is empty.</p>`,e.innerHTML=n;function r(e){let t=document.createElement(`div`);return t.innerText=e,t.innerHTML}