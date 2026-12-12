import{t as e}from"./frontend-errors-Bc6CC2Eb.js";e(),window.addGlow=async function(e,t){let n={green:`0 0 15px 5px rgba(0, 255, 0, 0.5)`,red:`0 0 15px 5px rgba(255, 0, 0, 0.5)`},r=document.querySelector(e);r.style.transition=`box-shadow 0.5s ease-in-out`,r.style.boxShadow=n[t]||n.green,await new Promise(e=>setTimeout(e,1e3)),r.style.boxShadow=`none`,await new Promise(e=>setTimeout(e,500))},window.notify=(e,t=`info`,n=5e3)=>{let r=document.getElementsByTagName(`body`)[0],i=`bg-indigo-50 border border-indigo-700`,a=`text-indigo-600`;t==`success`?(i=`bg-green-50 border border-green-600`,a=`text-green-600`):t==`danger`?(i=`bg-red-50 border border-red-600`,a=`text-red-600`):t==`info`?(i=`bg-indigo-50 border border-indigo-600`,a=`text-indigo-600`):t==`warning`&&(i=`bg-orange-50 border border-orange-600`,a=`text-orange-600`);let o=`
        <div class="fixed inset-x-0 top-20 pb-2 sm:pb-5 z-50" style="z-index: 50;" id="notification" dusk="notification">
            <div class="ml-auto max-w-2xl px-2 sm:px-6 lg:px-8">
                <div class="rounded-lg `+i+` p-2 shadow-lg sm:p-3">
                    <div class="flex flex-wrap relative items-center justify-between">
                        <div class="flex p-2 flex-1 items-center `+a+` font-medium">
                            `+e+`
                        </div>
                        <button class="absolute -top-2 -right-2 `+a+`"
                            onclick="return this.parentNode.parentNode.parentNode.parentNode.remove();">
                            <span class="sr-only">Dismiss</span>
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor"
                                aria-hidden="true" class="h-6 w-6 ">
                                <path fill-rule="evenodd"
                                    d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                                    clip-rule="evenodd">
                                </path>
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
        </div>
        `;r.insertAdjacentHTML(`afterBegin`,o),setTimeout(function(){let e=document.getElementById(`notification`);e&&e.remove()},n)},window.downloadFile=(e,t)=>{let n=document.createElement(`a`);n.href=t,n.download=e,n.click()},window.downloadFileFromString=(e,t,n)=>{var r=new Blob([e],{type:n}),i=URL.createObjectURL(r),a=document.createElement(`a`);a.href=i,a.download=t,document.body.appendChild(a),a.click(),document.body.removeChild(a),URL.revokeObjectURL(i)},window.copyToClipboard=e=>{let t=document.createElement(`textarea`);t.value=e,t.style.position=`fixed`,t.style.top=`-9999px`,document.body.appendChild(t),t.select(),document.execCommand(`copy`),document.body.removeChild(t)};function t(e){if(!e||typeof IntersectionObserver>`u`)return;let t=e.querySelectorAll(`img[data-src]`);if(!t.length)return;let n=new IntersectionObserver(e=>{e.forEach(e=>{if(!e.isIntersecting)return;let t=e.target,r=t.dataset.src;r&&(t.src=r,t.removeAttribute(`data-src`)),n.unobserve(t)})},{root:e,rootMargin:`48px 0px`,threshold:0});t.forEach(e=>n.observe(e))}export{t};