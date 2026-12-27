var ca=Object.defineProperty;var ua=(e,t,n)=>t in e?ca(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n;var B=(e,t,n)=>ua(e,typeof t!="symbol"?t+"":t,n);const pa=function(){const t=typeof document!="undefined"&&document.createElement("link").relList;return t&&t.supports&&t.supports("modulepreload")?"modulepreload":"preload"}(),ma=function(e,t){return new URL(e,t).href},$o={},Ii=function(t,n,i){let o=Promise.resolve();if(n&&n.length>0){const s=document.getElementsByTagName("link"),r=document.querySelector("meta[property=csp-nonce]"),l=(r==null?void 0:r.nonce)||(r==null?void 0:r.getAttribute("nonce"));o=Promise.allSettled(n.map(c=>{if(c=ma(c,i),c in $o)return;$o[c]=!0;const d=c.endsWith(".css"),g=d?'[rel="stylesheet"]':"";if(!!i)for(let y=s.length-1;y>=0;y--){const f=s[y];if(f.href===c&&(!d||f.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${c}"]${g}`))return;const k=document.createElement("link");if(k.rel=d?"stylesheet":pa,d||(k.as="script"),k.crossOrigin="",k.href=c,l&&k.setAttribute("nonce",l),document.head.appendChild(k),d)return new Promise((y,f)=>{k.addEventListener("load",y),k.addEventListener("error",()=>f(new Error(`Unable to preload CSS for ${c}`)))})}))}function a(s){const r=new Event("vite:preloadError",{cancelable:!0});if(r.payload=s,window.dispatchEvent(r),!r.defaultPrevented)throw s}return o.then(s=>{for(const r of s||[])r.status==="rejected"&&a(r.reason);return t().catch(a)})},Ue=[{slug:"every-wall-is-a-floor",title:"Every Wall Is a Floor",year:"2026",medium:"Digital painting",link:"https://objkt.com/tokens/KT18zWN8n7ypg8wEXAnubfJUp1iCziJbDssm/327",alt:"YEKTA, Every Wall Is a Floor. Digital painting by Hossein Yektapour",w:2576,h:1441,lqip:"data:image/webp;base64,UklGRqAAAABXRUJQVlA4IJQAAABwBACdASoYAA0APu1iqU2ppaQiMAgBMB2JYwCdACLY0L+mUGckH+489dJ7QAD96z0T2VU88vbhhIMd9WgLBqojDbvYxtPufRGKbShfDDpcCtaUlIv6NRHi/OMVi6fYy8jlgBV7FFJ0G1umz6BayrclZAnxQvjMFH7fqX4JrWZYNCkn7rO1KNb588joGA75ph/uUAAA",src:"img/yekta-every-wall-is-a-floor-yektapour-960.webp",srcset:"img/yekta-every-wall-is-a-floor-yektapour-480.webp 480w, img/yekta-every-wall-is-a-floor-yektapour-960.webp 960w, img/yekta-every-wall-is-a-floor-yektapour-1600.webp 1600w",details:["img/yekta-every-wall-is-a-floor-yektapour-d1.webp","img/yekta-every-wall-is-a-floor-yektapour-d2.webp"],type:"Digital painting",desc:"One room, seen from above, and the same man in it again and again. He lies curled asleep at the centre, sits at a desk, presses against the wall under the window, and falls out of the frame with his mouth open. Each wall has its own gravity, so each version of him lives on a different floor, in a different hour. A red thread runs from one to the next and ties them together. The light on the floor gathers into a skull, and a cockroach at the edge holds the end of the thread. The observer is never outside the scene.",video:"",size:"",focus:[[50,50]],meta:[["Medium","Digital painting"]]},{slug:"bearer",title:"Bearer",year:"2026",medium:"Digital painting",link:"https://objkt.com/tokens/KT1EUmicrhCZRtAA4FgY6L5HURPTzKDFX8EJ/12",alt:"YEKTA, Bearer. Digital painting by Hossein Yektapour",w:1800,h:2546,lqip:"data:image/webp;base64,UklGRowAAABXRUJQVlA4IIAAAACwBACdASoRABgAPu1sq1EppaOiqAqpMB2JZwC06AyypdiPTLpk5lt5xA/zs3cQAOIeF8ixOse75jDbXVw8o+TZJcWGeqZIKCmbNAtPi5u2OnzkV3MlXEGgF4aelOYr8GG9opI1/wHH+oM0esZayqHszaHkMYW0Ba/fHi5MpBrKAA==",src:"img/yekta-bearer-yektapour-960.webp",srcset:"img/yekta-bearer-yektapour-480.webp 480w, img/yekta-bearer-yektapour-960.webp 960w, img/yekta-bearer-yektapour-1600.webp 1600w",details:["img/yekta-bearer-yektapour-d1.webp","img/yekta-bearer-yektapour-d2.webp"],type:"Digital painting",desc:"A heavy man hangs in empty space, folded into himself, eyes shut tight, biting down on his own arm. A single red thread runs from above, wraps around his chest, his legs and his ankles, and drops away below him. His hand is clenched, but it holds nothing. Whatever the thread is, he never picked it up, and he is carrying it anyway.",video:"",size:"",focus:[[50,50]],meta:[["Medium","Digital painting"]]},{slug:"docile-body",title:"Docile Body",year:"2026",medium:"Digital painting",link:"https://objkt.com/tokens/KT1S3SgNCY7PcYRkbeEPzFg3UxJCuAX2fxst/14",alt:"YEKTA, Docile Body. Digital painting by Hossein Yektapour",w:2576,h:1355,lqip:"data:image/webp;base64,UklGRqAAAABXRUJQVlA4IJQAAAAwBACdASoYAA0APu1iqU2ppaOiMAgBMB2JYwCdAYxs7YaDkS9WvG7YADAA/qw8r2ipOM+wbPoTohVmB1YexnEsbNEqBasENcUYbgANstO+nNAQ4NxaqhBo/46iVarNYpix/fRQ7Dj6fbAr6ew3tSDNEb2kimYWh9BMSXaaXanB1/8p9JoSvM7b5XbYn26xiv2eJNAA",src:"img/yekta-docile-body-yektapour-960.webp",srcset:"img/yekta-docile-body-yektapour-480.webp 480w, img/yekta-docile-body-yektapour-960.webp 960w, img/yekta-docile-body-yektapour-1600.webp 1600w",details:["img/yekta-docile-body-yektapour-d1.webp","img/yekta-docile-body-yektapour-d2.webp"],type:"Digital painting",desc:"Both the box and the way out take a toll on the person. Still, someone has to step outside for the walls to move.",video:"",size:"",focus:[[50,50]],meta:[["Medium","Digital painting"]]},{slug:"drained-flesh",title:"Drained Flesh",year:"2026",medium:"Digital painting",link:"https://objkt.com/tokens/hicetnunc/886203",alt:"YEKTA, Drained Flesh. Digital painting by Hossein Yektapour",w:2576,h:1634,lqip:"data:image/webp;base64,UklGRqAAAABXRUJQVlA4IJQAAAAwBACdASoYAA8APu1iqU2ppaOiMAgBMB2JZQCdMoAlvhQAfc58hZai/SAA+5UmsSvU3a9s6yzNHVjjdqip05waTKotI79dw6m0HfCI7okgPUCq4+85SKr6Lko1BI2PlfeRNjTmUH2b/3OAC2mpBbj4Kr4C+Oz/1Ndzbep4xd0BMz1GeBa/2xKZIKNrt7kYaEpRGAAA",src:"img/yekta-drained-flesh-yektapour-960.webp",srcset:"img/yekta-drained-flesh-yektapour-480.webp 480w, img/yekta-drained-flesh-yektapour-960.webp 960w, img/yekta-drained-flesh-yektapour-1600.webp 1600w",details:["img/yekta-drained-flesh-yektapour-d1.webp","img/yekta-drained-flesh-yektapour-d2.webp"],type:"Digital painting",desc:"A heavy man leans against a wall, eyes closed, arms wrapped around his own body. Beside him stand smooth mannequins, then a detached leg, then a head resting on a block, all tied together by one red thread. A metamorphosis that goes the other way: from flesh, to form, to fragments.",video:"",size:"",focus:[[50,50]],meta:[["Medium","Digital painting"]]},{slug:"futility",title:"Futility",year:"2026",medium:"Digital painting",link:"https://objkt.com/tokens/KT1FYCpBuouzkRScrs265RsNDJS4PehNm7Bz/271",alt:"YEKTA, Futility. Digital painting by Hossein Yektapour",w:2576,h:1924,lqip:"data:image/webp;base64,UklGRpAAAABXRUJQVlA4IIQAAACwBACdASoYABIAPu1ur1KppiQiqAgBMB2JZwC7AA0jFBTQXv9JXUCfngMh1bsAAPg/jnpDmZUDsmcqmBIBRTCUTjBktSJIDTBaIA2cUUIwK88NcTzUXZLJUQUoxPCxu3Z8Qj9OKhk7uBg/QhRCrnUJxUdMkWuZpnjO20JXcW0HT6VAAAA=",src:"img/yekta-futility-yektapour-960.webp",srcset:"img/yekta-futility-yektapour-480.webp 480w, img/yekta-futility-yektapour-960.webp 960w, img/yekta-futility-yektapour-1600.webp 1600w",details:["img/yekta-futility-yektapour-d1.webp","img/yekta-futility-yektapour-d2.webp"],type:"Digital painting",desc:"A man kneels in a bare room, his hand on a small block, facing a wall with a narrow triangular hole at its foot. A thin red cord runs across the floor toward it. As an interactive piece, every touch makes him push: five blows bring the wall down, and behind it stands the same wall.",video:"",size:"",focus:[[50,50]],meta:[["Medium","Digital painting"]]},{slug:"s-knot",title:"S-KNOT",year:"2026",medium:"Digital painting",link:"https://objkt.com/tokens/KT1FoTrsVjDTmLbxmLgGwd9u7xW8itdzYQ8h/238",alt:"YEKTA, S-KNOT. Digital painting by Hossein Yektapour",w:1967,h:2576,lqip:"data:image/webp;base64,UklGRt4AAABXRUJQVlA4INIAAABQBgCdASoYAB8APu1kqk2ppaQiMAgBMB2JQBYeNdymA1VQ0wEyRwvwWIp7BIhnU5Pc+0brAIaZWZy3AAD+wgdf8iDVZT1RSODwgHc8cP9XngOIFkQE1ZpKCPeBev9+wu3vtcHY5R7uEDybgTTrCdhHzIYF5CmSp84AHsYkqq61NLpmScP8bOfrl6QsDLjh6pmZuSZZsFuQyHa2r18apiYFJohwy6lx6uRZQlUZw/658ckvfLzZTsBdYg9NUH/j0DprsOo2GDTVcs4VcpPrHmJZMAA=",src:"img/yekta-s-knot-yektapour-960.webp",srcset:"img/yekta-s-knot-yektapour-480.webp 480w, img/yekta-s-knot-yektapour-960.webp 960w, img/yekta-s-knot-yektapour-1600.webp 1600w",details:["img/yekta-s-knot-yektapour-d1.webp","img/yekta-s-knot-yektapour-d2.webp"],type:"Digital painting",desc:"A head that has tied itself into a knot of its own flesh, held by loose red threads. Somewhere inside, one eye is still looking out.",video:"",size:"",focus:[[50,50]],meta:[["Medium","Digital painting"]]},{slug:"undestined",title:"Undestined",year:"2026",medium:"Digital painting",link:"https://objkt.com/tokens/KT18zWN8n7ypg8wEXAnubfJUp1iCziJbDssm/280",alt:"YEKTA, Undestined. Digital painting by Hossein Yektapour",w:1821,h:2576,lqip:"data:image/webp;base64,UklGRhQBAABXRUJQVlA4IAgBAAAwBgCdASoYACIAPu1urFCppqQiqqgBMB2JZwDA4AgduQ6uLgX77LXJIV/5FXGz+Ao89pr5H8OQsi7AAP7Zmk8cmB2iqKwAcVFUVIyqyCZv8MlQNBdlH9Sx6/octJhsohcX4PK5B5GupXsFXRjvUrn29o3JR0rWxthe4KKFTMh9Vc625ud2XT5Sd5zSe7TGksIlRHGEstNLGe8ktoz5yXkO30jEgASx8jRAr9Ez7DrLOZlFu4Liy53R+w37QLu/ss5EdBQft1pwE6/lb5b9yXxojyFNATvlgS/gOyaNkurOnfgV8XEUQC09jHGqxZ5pjOR6pKw+efG9SWYc/9a4bygPQSksXZxUAAA=",src:"img/yekta-undestined-yektapour-960.webp",srcset:"img/yekta-undestined-yektapour-480.webp 480w, img/yekta-undestined-yektapour-960.webp 960w, img/yekta-undestined-yektapour-1600.webp 1600w",details:["img/yekta-undestined-yektapour-d1.webp","img/yekta-undestined-yektapour-d2.webp"],type:"Digital painting",desc:"Stone heads balanced one on another, bound by a single red thread. Beside them a spinning top keeps turning, the only thing here still free to move.",video:"",size:"",focus:[[50,50]],meta:[["Medium","Digital painting"]]},{slug:"vertigo",title:"Vertigo",year:"2026",medium:"Digital painting",link:"https://objkt.com/tokens/KT1NEzFZtMwAqF3NAYaSZ25Goinq7yve4qEQ/20",alt:"YEKTA, Vertigo. Digital painting by Hossein Yektapour",w:2576,h:1898,lqip:"data:image/webp;base64,UklGRpIAAABXRUJQVlA4IIYAAABQBQCdASoYABIAPu1irFAppSQisBgIATAdiWUAtOgR+aolbVBc9ZdSM0jdF5O01RGqB0AA+kh1YpNH08vH9Ze4N/B7g4cX2GrkSYLNw0VC5QwkP9dRqKxZAiEXqXzXyzpNJjsbmkU/l2U9lUd8jBtRT7rZz8Hssdk9Duvh4ykuIQpTyhgAAA==",src:"img/yekta-vertigo-yektapour-960.webp",srcset:"img/yekta-vertigo-yektapour-480.webp 480w, img/yekta-vertigo-yektapour-960.webp 960w, img/yekta-vertigo-yektapour-1600.webp 1600w",details:["img/yekta-vertigo-yektapour-d1.webp","img/yekta-vertigo-yektapour-d2.webp"],type:"Digital painting",desc:"A wounded back, and behind it a crowd scratched into the wall like a memory that refuses to stay drawn. The dizziness of carrying everyone you have been.",video:"",size:"",focus:[[50,50]],meta:[["Medium","Digital painting"]]},{slug:"the-witness",title:"The Witness",year:"2026",medium:"Digital painting",link:"https://objkt.com/tokens/KT1QxHdNp7jBuLYbYr7njL7FtJHpCmPvbBxv/14",alt:"YEKTA, The Witness. Digital painting by Hossein Yektapour",w:2576,h:1880,lqip:"data:image/webp;base64,UklGRrwAAABXRUJQVlA4ILAAAABQBQCdASoYABIAPu1ur1KppiQiqAgBMB2JZwC+SAxYYCtwubfWkmE4ZDDF1gPs8rpnDQAA/uW5PERF5Aq0A4V/bIKkYjwoPB/evmvTb67m4ojlDZ9ZkknAjg1IE4TdBmUbqkgEhI4CwEvIPO3CKR8R78HSQ7nzivtCJxGXkZ9O1uC/1qFRxEv3OYKMseNJvOeY6c2mphSNgQia/Vuf7U3Wro7hfRVZ2N7OyJMdKgAAAA==",src:"img/yekta-the-witness-yektapour-960.webp",srcset:"img/yekta-the-witness-yektapour-480.webp 480w, img/yekta-the-witness-yektapour-960.webp 960w, img/yekta-the-witness-yektapour-1600.webp 1600w",details:["img/yekta-the-witness-yektapour-d1.webp","img/yekta-the-witness-yektapour-d2.webp"],type:"Digital painting",desc:"Faces dissolve into a storm of brushwork while handwritten confessions surface and sink. The one who saw and the one who did turn out to share a face.",video:"",size:"",focus:[[50,50]],meta:[["Medium","Digital painting"]]},{slug:"kiss-of-death",title:"Kiss of Death",year:"2023",medium:"Digital painting",link:"https://objkt.com/tokens/KT1QxHdNp7jBuLYbYr7njL7FtJHpCmPvbBxv/13",alt:"YEKTA, Kiss of Death. Digital painting by Hossein Yektapour",w:1693,h:2576,lqip:"data:image/webp;base64,UklGRqYAAABXRUJQVlA4IJoAAAAwBQCdASoYACUAPu1op08ppiMiKqwBMB2JZQDIXCElLW4+hx8JUgcMNmAeUcH2pUg1AAD+78ndyJNAvGxkrJp2kx+nsihThbJAznyUgwnHpRXveIde6qMhZcxdEC0Lim51/fuZunqZDJCDUEconHbHrURlnJDpyMAh00v9Ho5+k5D02Sa1ENH4bRRuWJAy7JVy2QtKJZNAAAAA",src:"img/yekta-kiss-of-death-yektapour-960.webp",srcset:"img/yekta-kiss-of-death-yektapour-480.webp 480w, img/yekta-kiss-of-death-yektapour-960.webp 960w, img/yekta-kiss-of-death-yektapour-1600.webp 1600w",details:["img/yekta-kiss-of-death-yektapour-d1.webp","img/yekta-kiss-of-death-yektapour-d2.webp"],type:"Digital painting",desc:"A cloud of skulls hangs above a body laid open on a ledge, vines growing out of it. Something above feeds on what lies below.",video:"",size:"",focus:[[50,50]],meta:[["Medium","Digital painting"]]},{slug:"the-weight-of-night",title:"The Weight of Night",year:"2025",medium:"Digital painting",link:"https://objkt.com/tokens/KT1QxHdNp7jBuLYbYr7njL7FtJHpCmPvbBxv/12",alt:"YEKTA, The Weight of Night. Digital painting by Hossein Yektapour",w:1822,h:2576,lqip:"data:image/webp;base64,UklGRnoAAABXRUJQVlA4IG4AAAAwBQCdASoYACIAPuVcp02pJSOiNVv4ASAciWkAAHdZBXpOHoo8yVzJ53tBQxf2uFC8AAD+7zeejY1I+jKc77K/VUJNrwrGR4koOcKndA1yN0ETXAdI7B+Ba9SzCMsD+7KU5ngXq0sGu4QYxyOAAA==",src:"img/yekta-the-weight-of-night-yektapour-960.webp",srcset:"img/yekta-the-weight-of-night-yektapour-480.webp 480w, img/yekta-the-weight-of-night-yektapour-960.webp 960w, img/yekta-the-weight-of-night-yektapour-1600.webp 1600w",details:["img/yekta-the-weight-of-night-yektapour-d1.webp","img/yekta-the-weight-of-night-yektapour-d2.webp"],type:"Digital painting",desc:"An empty chair, a pair of shoes, and a body that exists only as trembling outlines of red, yellow and blue. The night presses down from the ceiling.",video:"",size:"",focus:[[50,50]],meta:[["Medium","Digital painting"]]},{slug:"corrupted-evolution",title:"Corrupted Evolution",year:"2025",medium:"Digital painting",link:"https://objkt.com/tokens/KT1QxHdNp7jBuLYbYr7njL7FtJHpCmPvbBxv/11",alt:"YEKTA, Corrupted Evolution. Digital painting by Hossein Yektapour",w:2576,h:1279,lqip:"data:image/webp;base64,UklGRoAAAABXRUJQVlA4IHQAAADQAwCdASoYAAwAPu1iqk2ppaQiMAgBMB2JaQAAMgfGvwv/ApP7uAAA/kfOLxXFgFhZTaFFU9jTkVvziH+HBxF4Y7/yD0WPojRU5YtU2KHCrmhRmcqSLyEYbVeFTjVfYxuwOOpqm8EPsq4vF5MAZLOZTWwwAA==",src:"img/yekta-corrupted-evolution-yektapour-960.webp",srcset:"img/yekta-corrupted-evolution-yektapour-480.webp 480w, img/yekta-corrupted-evolution-yektapour-960.webp 960w, img/yekta-corrupted-evolution-yektapour-1600.webp 1600w",details:["img/yekta-corrupted-evolution-yektapour-d1.webp","img/yekta-corrupted-evolution-yektapour-d2.webp"],type:"Digital painting",desc:"A procession of hooded figures, bent a little lower with every step until they crawl. Evolution, walking in reverse.",video:"",size:"",focus:[[50,50]],meta:[["Medium","Digital painting"]]},{slug:"aperture",title:"Aperture",year:"2025",medium:"Digital painting",link:"https://objkt.com/tokens/KT1JGik2bL43HNCxy5SwMib7c68rZdcYKNzj/35",alt:"YEKTA, Aperture. Digital painting by Hossein Yektapour",w:2576,h:2576,lqip:"data:image/webp;base64,UklGRpIAAABXRUJQVlA4IIYAAACQBQCdASoYABgAPu1oqk+ppiOiKA1RMB2JZwDImBI3+V2jpG7h4aDC0NaZIy3TEr8hQh0DIAD+7Ab9INABPcJUmRLsIwrFzkSiueAVRMtZfnPsPimL4GytoXffKwR71pSenP3R5b3m1HEJyThs/Mvk6zwtZN7EE2y2DhtZa7D8FDIctd6QAA==",src:"img/yekta-aperture-yektapour-960.webp",srcset:"img/yekta-aperture-yektapour-480.webp 480w, img/yekta-aperture-yektapour-960.webp 960w, img/yekta-aperture-yektapour-1600.webp 1600w",details:["img/yekta-aperture-yektapour-d1.webp","img/yekta-aperture-yektapour-d2.webp"],type:"Digital painting",desc:"A ring of countless bodies spiraling around a single wound of light. The opening everyone is pushed toward, and no one chooses.",video:"",size:"",focus:[[50,50]],meta:[["Medium","Digital painting"]]},{slug:"snarth",title:"Snarth",year:"2025",medium:"Digital painting",link:"https://objkt.com/tokens/objkt-art-pack-season-1/48",alt:"YEKTA, Snarth. Digital painting by Hossein Yektapour",w:1803,h:2576,lqip:"data:image/webp;base64,UklGRgIBAABXRUJQVlA4IPYAAABQBgCdASoYACIAPu1oqVCppaOiqrgMATAdiWcAw+gLin7n/bijGpTQKv+/7HF8d5cg5SXaJvJ18ze8YAD+eKs1yKACbbirBtMWjmA9RbHFWZ3xdf07xt0FeqEg7bs4rDdzKjuNqfvLWtPu0Fioa28q/tdkjwnn7+Bik1CrVUcUAZS1Ftq/jwJoi9UrGgElG7CgX8OU8Au46tux3R0oKA9jV8vgiQHUlzB6q0eAZgObfrEB4dRcB44Tg8J09SJTgUqnhPnExqekGoL9HCSCgZpx8mmgyKVwM69N70KYCVaSd138e0cjNSJ55cQ4gATXlgle7JJCiAA=",src:"img/yekta-snarth-yektapour-960.webp",srcset:"img/yekta-snarth-yektapour-480.webp 480w, img/yekta-snarth-yektapour-960.webp 960w, img/yekta-snarth-yektapour-1600.webp 1600w",details:["img/yekta-snarth-yektapour-d1.webp","img/yekta-snarth-yektapour-d2.webp"],type:"Digital painting",desc:"A colossal sleeping face under a lid of clouds, its features climbed by tiny people and crossed by red threads. A mind as landscape.",video:"",size:"",focus:[[50,50]],meta:[["Medium","Digital painting"]]},{slug:"yekta",title:"Yekta",year:"2025",medium:"Digital painting",link:"https://objkt.com/tokens/KT1G1wt3PFhfLf6UW6bJGsuNuhgnNWKSh7sW/343",alt:"YEKTA, Yekta. Digital painting by Hossein Yektapour",w:1932,h:2576,lqip:"data:image/webp;base64,UklGRswAAABXRUJQVlA4IMAAAACwBQCdASoYACAAPu1kqU2ppaOiMAgBMB2JYwCw7A8sPCauscTFZf15XlsqUQyv+Pd7oO8segAA364dxOW/JO/dJJKBMSzyVC6hupkuEb4Gq0xiRqn6ia1NHwJjtgSqfkiPVsIoD0TyXfr46xNnbJHgrPEVlIqaS8tUbEm1y2+dngwXMUVeEC63mkb93JL1o0p4OsOuanjibPVArAjvxDl027O1OE44m8dIIbti34S4e3NQbcSVwgCgg0phsjcjgAA=",src:"img/yekta-yekta-yektapour-960.webp",srcset:"img/yekta-yekta-yektapour-480.webp 480w, img/yekta-yekta-yektapour-960.webp 960w, img/yekta-yekta-yektapour-1600.webp 1600w",details:["img/yekta-yekta-yektapour-d1.webp","img/yekta-yekta-yektapour-d2.webp"],type:"Digital painting",desc:"A horned self-portrait behind strings, a hand pulling the thread that moves its own face. Player and instrument at once.",video:"",size:"",focus:[[50,50]],meta:[["Medium","Digital painting"]]},{slug:"game",title:"Game",year:"2025",medium:"Digital painting",link:"https://objkt.com/tokens/KT1Feeb2hAvAnR4vqU2XC5HKXdQNYUZLbHsM/656",alt:"YEKTA, Game. Digital painting by Hossein Yektapour",w:1803,h:2576,lqip:"data:image/webp;base64,UklGRrwAAABXRUJQVlA4ILAAAAAwBgCdASoYACIAPu1cqE4ppKOiMBqqqTAdiWUAuwAX0W7x1phiPk7EF8Lgs7TBCps50lI0Xa1kzqAAAP6xRMo8Lfd9S2OdxLezujpCbT9A/Rsl2t3W8hJain1t3JQZRnVmjzU4pbCjBnI0MlUpUiOx9d5AfRzgmmEj4DmzSu3BB7KawnEA6l6r5OlhZhdoytHyXIz+iwpdJg7xqIsCGBFxzzkG3H2fK82uY8lFZwAAAA==",src:"img/yekta-game-yektapour-960.webp",srcset:"img/yekta-game-yektapour-480.webp 480w, img/yekta-game-yektapour-960.webp 960w, img/yekta-game-yektapour-1600.webp 1600w",details:["img/yekta-game-yektapour-d1.webp","img/yekta-game-yektapour-d2.webp"],type:"Digital painting",desc:"A seated figure with horns, a pencil in hand, unsure whether he is writing the rules or being written by them.",video:"",size:"",focus:[[50,50]],meta:[["Medium","Digital painting"]]},{slug:"doors",title:"Doors",year:"2024",medium:"Digital painting",link:"https://objkt.com/tokens/KT1Feeb2hAvAnR4vqU2XC5HKXdQNYUZLbHsM/405",alt:"YEKTA, Doors. Digital painting by Hossein Yektapour",w:2576,h:1780,lqip:"data:image/webp;base64,UklGRoAAAABXRUJQVlA4IHQAAAAwBACdASoYABEAPuFep02opSQiMAwBEBwJZQAAQvQ+gNdZ+q3Vqqb5OgAA/tlJx7qkbr0AdfJB5ew+zK7OXbrrqRpoNmWYtvUEblLenXl4JgfJ+sxR+KdI8BN3eLhxDi1xI8TfkEcOf5wV4JtSCqW5ukrAAA==",src:"img/yekta-doors-yektapour-960.webp",srcset:"img/yekta-doors-yektapour-480.webp 480w, img/yekta-doors-yektapour-960.webp 960w, img/yekta-doors-yektapour-1600.webp 1600w",details:["img/yekta-doors-yektapour-d1.webp","img/yekta-doors-yektapour-d2.webp"],type:"Digital painting",desc:"A man sits among old leaning doors, a red thread running from his lips across the floor toward a pair of scissors he has not picked up.",video:"",size:"",focus:[[50,50]],meta:[["Medium","Digital painting"]]},{slug:"ocd",title:"OCD",year:"2024",medium:"Digital painting",link:"https://objkt.com/tokens/KT1Feeb2hAvAnR4vqU2XC5HKXdQNYUZLbHsM/256",alt:"YEKTA, OCD. Digital painting by Hossein Yektapour",w:2153,h:2576,lqip:"data:image/webp;base64,UklGRtAAAABXRUJQVlA4IMQAAADQBQCdASoYAB0APt1YpE2opSOiN/qoARAbiUAZhDUAJEJdKFYMWGpslbudOKRa4//K/EZgT2tAAP6+D0TKprAmq0VtBEqB+udc6GauClhf1+t8mPWHGV6gpBAWZYw+csbYKSPJDd60savzgpWISBd4jsEoz7xJINoZm7hj7P9/Gkl6cHc8qpvGr0LAwDyISQJoaJ38ijuCG8IuXLiugMmBOVw+oSUpQmLOiM0MdepvNv3yhZeMm80jRemNfXSdoTe/AAAA",src:"img/yekta-ocd-yektapour-960.webp",srcset:"img/yekta-ocd-yektapour-480.webp 480w, img/yekta-ocd-yektapour-960.webp 960w, img/yekta-ocd-yektapour-1600.webp 1600w",details:["img/yekta-ocd-yektapour-d1.webp","img/yekta-ocd-yektapour-d2.webp"],type:"Digital painting",desc:"A room half under water, paper boats on the surface and a whole life sunk below. Everything in order, everything drowning.",video:"",size:"",focus:[[50,50]],meta:[["Medium","Digital painting"]]},{slug:"dilemma",title:"Dilemma",year:"2024",medium:"Digital painting",link:"https://objkt.com/tokens/KT1Feeb2hAvAnR4vqU2XC5HKXdQNYUZLbHsM/146",alt:"YEKTA, Dilemma. Digital painting by Hossein Yektapour",w:2576,h:2396,lqip:"data:image/webp;base64,UklGRpIAAABXRUJQVlA4IIYAAAAwBQCdASoYABYAPu1qqFAppiOiqA1RMB2JZQDM0BEKDGWyK4y2lbiz9ZmKqmnCcAhIAAD+2sXSqquw8GWsi3EtfiZzvpkf5wxma8Fxds1uzlK+f7RjzHHOX6QOycQ6lD4A9Mer9OgYMf6yk0kQBG+5Bv7GI+dUI/4SHlL05LFBscVcUAAAAA==",src:"img/yekta-dilemma-yektapour-960.webp",srcset:"img/yekta-dilemma-yektapour-480.webp 480w, img/yekta-dilemma-yektapour-960.webp 960w, img/yekta-dilemma-yektapour-1600.webp 1600w",details:["img/yekta-dilemma-yektapour-d1.webp","img/yekta-dilemma-yektapour-d2.webp"],type:"Digital painting",desc:"A figure full of holes climbs a stair while its missing pieces drift behind on red threads. Each step leaves more of him below.",video:"",size:"",focus:[[50,50]],meta:[["Medium","Digital painting"]]},{slug:"inner-peace",title:"Inner Peace",year:"2024",medium:"Digital painting",link:"https://objkt.com/tokens/KT1QxHdNp7jBuLYbYr7njL7FtJHpCmPvbBxv/10",alt:"YEKTA, Inner Peace. Digital painting by Hossein Yektapour",w:1931,h:2576,lqip:"data:image/webp;base64,UklGRpYAAABXRUJQVlA4IIoAAABQBQCdASoYACAAPu1srVCppiQiqAqpMB2JZQDHMDCR2Jzh2AXTrhyVhLcZUnIBahYrTYAA3jJvD6ztKxZ83E+W2WBlB8B0lP1lW7O52lDDOZu/ttRVYkMm1KMpFiMJyvX/xP5kFe6hEAyRSGfT0G59REMB58k2F8zjIrP7r9tVIH3aUYplv2SYAAA=",src:"img/yekta-inner-peace-yektapour-960.webp",srcset:"img/yekta-inner-peace-yektapour-480.webp 480w, img/yekta-inner-peace-yektapour-960.webp 960w, img/yekta-inner-peace-yektapour-1600.webp 1600w",details:["img/yekta-inner-peace-yektapour-d1.webp","img/yekta-inner-peace-yektapour-d2.webp"],type:"Digital painting",desc:"Two dancers wound into one body by a red thread, held inside a circle of torn color. Balance that only exists while they keep moving.",video:"",size:"",focus:[[50,50]],meta:[["Medium","Digital painting"]]},{slug:"fall",title:"Fall",year:"2024",medium:"Digital painting",link:"https://objkt.com/tokens/KT1QxHdNp7jBuLYbYr7njL7FtJHpCmPvbBxv/9",alt:"YEKTA, Fall. Digital painting by Hossein Yektapour",w:1932,h:2576,lqip:"data:image/webp;base64,UklGRrIAAABXRUJQVlA4IKYAAABQBQCdASoYACAAPu1or1CppaQiqAqpMB2JZQDGBDTdIwvRRuFV8qhayAPHWa0ER1iIooAA/t7MrBLzyqf4ZEXthEfadkKomJF+JPxOrFbfdSj5e5nTADnFU8N4cglWFTrktXrb+jGn5+OjYPbOmH7yLJpAjts//Ava27qSZA0ODf2fP6gygNkVBY1JkVPtfFJZA5bk5XKajwGYl6fpCOA3QFVlgAAA",src:"img/yekta-fall-yektapour-960.webp",srcset:"img/yekta-fall-yektapour-480.webp 480w, img/yekta-fall-yektapour-960.webp 960w, img/yekta-fall-yektapour-1600.webp 1600w",details:["img/yekta-fall-yektapour-d1.webp","img/yekta-fall-yektapour-d2.webp"],type:"Digital painting",desc:"Four figures stacked on one another, tied by a red thread above an open floor. If one slips, all of them go.",video:"",size:"",focus:[[50,50]],meta:[["Medium","Digital painting"]]},{slug:"criminal",title:"Criminal",year:"2024",medium:"Digital painting",link:"https://objkt.com/tokens/KT1HiiSNLocF2a3xeSbtQLGmiU2My3EMjUU1/2",alt:"YEKTA, Criminal. Digital painting by Hossein Yektapour",w:2576,h:1686,lqip:"data:image/webp;base64,UklGRogAAABXRUJQVlA4IHwAAABQBACdASoYABAAPu1iqU2ppaOiMAgBMB2JZwDLLYuQtr4IeGCQPeNP+wOAAPN4kZjye9bd2OiLXrGw0BA8Iu470ksjwjDsgTqwler5yRETl5TM2p/SE4X5kE7+tjLqhU4PDOC4/8iQWAO/lN8poGeeeKmKoYm5IKQMXgAA",src:"img/yekta-criminal-yektapour-960.webp",srcset:"img/yekta-criminal-yektapour-480.webp 480w, img/yekta-criminal-yektapour-960.webp 960w, img/yekta-criminal-yektapour-1600.webp 1600w",details:["img/yekta-criminal-yektapour-d1.webp","img/yekta-criminal-yektapour-d2.webp"],type:"Digital painting",desc:"Seen from above: a body, a chalk outline that does not quite fit, scattered books and an overturned chair. The scene asks who drew the line.",video:"",size:"",focus:[[50,50]],meta:[["Medium","Digital painting"]]},{slug:"ameretat",title:"Ameretat",year:"2023",medium:"Digital painting",link:"https://app.manifold.xyz/c/ameretat",alt:"YEKTA, Ameretat. Digital painting by Hossein Yektapour",w:2576,h:859,lqip:"data:image/webp;base64,UklGRmoAAABXRUJQVlA4IF4AAAAQBACdASoYAAgAPu1kqU2ppaQiMAgBMB2JYgCdMoAKekf3l8gXRKkUQAD+/bCfC+8OzSnA7axAultXQEXw/1dMZtMxaEtaRjHucr0sxCOrSg3mnrFygaUXdc6gAAAA",src:"img/yekta-ameretat-yektapour-960.webp",srcset:"img/yekta-ameretat-yektapour-480.webp 480w, img/yekta-ameretat-yektapour-960.webp 960w, img/yekta-ameretat-yektapour-1600.webp 1600w",details:["img/yekta-ameretat-yektapour-d1.webp","img/yekta-ameretat-yektapour-d2.webp"],type:"Digital painting",desc:"After a forest fire, the birds come back to a world without branches. A woman tilts her head back and turns her hair into dry branches, and in them she builds nests so that flight and freedom can survive. A snake winds through the shelter, and the ground below still burns. Ameretat, the ancient name for immortality, painted as the stubborn will to rebuild.",video:"",size:"",focus:[[50,50]],meta:[["Medium","Digital painting"]]},{slug:"hero",title:"Hero",year:"2023",medium:"Digital painting",link:"https://objkt.com/tokens/KT1QxHdNp7jBuLYbYr7njL7FtJHpCmPvbBxv/8",alt:"YEKTA, Hero. Digital painting by Hossein Yektapour",w:2254,h:2576,lqip:"data:image/webp;base64,UklGRn4AAABXRUJQVlA4IHIAAABQBQCdASoYABsAPtVapE2oJaOiN+gBABqJZQDE2CTVuSFxCjwGpU7KvdNfwtwEgR2SUAAA/r2PFPEsKytXUYyBTf2EgmDJHvPHOnRYcbFN7wUWltXo1DNySZ6pkFVV6LP3+KZA6ApQz6IVhI/z1BgAAAA=",src:"img/yekta-hero-yektapour-960.webp",srcset:"img/yekta-hero-yektapour-480.webp 480w, img/yekta-hero-yektapour-960.webp 960w, img/yekta-hero-yektapour-1600.webp 1600w",details:["img/yekta-hero-yektapour-d1.webp","img/yekta-hero-yektapour-d2.webp"],type:"Digital painting",desc:"A thin man on a wooden chair faces a window bricked shut. Boxing gloves hang on the wall; a saw waits on the floor.",video:"",size:"",focus:[[50,50]],meta:[["Medium","Digital painting"]]},{slug:"goodbye",title:"Goodbye",year:"2023",medium:"Digital painting",link:"https://objkt.com/tokens/KT1QxHdNp7jBuLYbYr7njL7FtJHpCmPvbBxv/7",alt:"YEKTA, Goodbye. Digital painting by Hossein Yektapour",w:2576,h:2045,lqip:"data:image/webp;base64,UklGRoAAAABXRUJQVlA4IHQAAACQBACdASoYABMAPuVgpU2pJaOiMAwBIByJZQDH5CFd/v3yCxvRc5GPCV2wBoAA/uv4as8xXs16M+paegiC80YKXRbhRxrD/I3Zygtb5dRSPvrwubVJNpeIntfX4dKKB0E1EgY/pmjrLsix+/4VDXGPhYAAAA==",src:"img/yekta-goodbye-yektapour-960.webp",srcset:"img/yekta-goodbye-yektapour-480.webp 480w, img/yekta-goodbye-yektapour-960.webp 960w, img/yekta-goodbye-yektapour-1600.webp 1600w",details:["img/yekta-goodbye-yektapour-d1.webp","img/yekta-goodbye-yektapour-d2.webp"],type:"Digital painting",desc:"A man hides his face beside a house of cards while someone climbs the stairs behind him, already half gone.",video:"",size:"",focus:[[50,50]],meta:[["Medium","Digital painting"]]},{slug:"inner-self",title:"Inner Self",year:"2023",medium:"Digital painting",link:"https://objkt.com/tokens/KT1QxHdNp7jBuLYbYr7njL7FtJHpCmPvbBxv/6",alt:"YEKTA, Inner Self. Digital painting by Hossein Yektapour",w:2576,h:2064,lqip:"data:image/webp;base64,UklGRnIAAABXRUJQVlA4IGYAAAAQBACdASoYABMAPu1iqE4ppaOiMBgMATAdiWcAw6wEiJVo7G++kRPGKAD958b49JbdQgame340sGhD+11l4cWFfAMPOJ1Gh1E2BVtX4E/Xhu3eYW/mEnHfY4ViuA9bzaoA5jQAAAA=",src:"img/yekta-inner-self-yektapour-960.webp",srcset:"img/yekta-inner-self-yektapour-480.webp 480w, img/yekta-inner-self-yektapour-960.webp 960w, img/yekta-inner-self-yektapour-1600.webp 1600w",details:["img/yekta-inner-self-yektapour-d1.webp","img/yekta-inner-self-yektapour-d2.webp"],type:"Digital painting",desc:"Half of a body steps out of a cracked wall, pencil to its eye, drawing the face it is about to become.",video:"",size:"",focus:[[50,50]],meta:[["Medium","Digital painting"]]},{slug:"life-is-a-game",title:"Life Is A Game",year:"2023",medium:"Digital painting",link:"https://objkt.com/tokens/KT1QxHdNp7jBuLYbYr7njL7FtJHpCmPvbBxv/5",alt:"YEKTA, Life Is A Game. Digital painting by Hossein Yektapour",w:2062,h:2576,lqip:"data:image/webp;base64,UklGRsgAAABXRUJQVlA4ILwAAABwBQCdASoYAB4APu1qrVEppaQiqAqpMB2JZQDGBYx2ZXySch5d2P+Caid6w1iRcUIy17PwAP6llEXNTt47/Mu4hxo3+evVdeaFYPWwYZlhRbtWqA9PaAyNbH8/UrcUjarlJN9tjt1AxKu3GF7gW4JrIhECx+7GxMWDB6OgRD1kLAqjRv2wmEtQpMH+cBzcYdBvaScJwf5seGX3oDyyfzzChsll8G3rAPoK8rNqWDh7HssUL1gDgkxdOAAAAA==",src:"img/yekta-life-is-a-game-yektapour-960.webp",srcset:"img/yekta-life-is-a-game-yektapour-480.webp 480w, img/yekta-life-is-a-game-yektapour-960.webp 960w, img/yekta-life-is-a-game-yektapour-1600.webp 1600w",details:["img/yekta-life-is-a-game-yektapour-d1.webp","img/yekta-life-is-a-game-yektapour-d2.webp"],type:"Digital painting",desc:"A head turned into a chessboard while two hands play their moves on top of it. The eyes watch from the palms.",video:"",size:"",focus:[[50,50]],meta:[["Medium","Digital painting"]]},{slug:"shadow",title:"Shadow",year:"2023",medium:"Digital painting",link:"https://objkt.com/tokens/KT1QxHdNp7jBuLYbYr7njL7FtJHpCmPvbBxv/4",alt:"YEKTA, Shadow. Digital painting by Hossein Yektapour",w:2150,h:2576,lqip:"data:image/webp;base64,UklGRqQAAABXRUJQVlA4IJgAAABwBQCdASoYAB0APu1gqU6ppSOiMBgMATAdiWUAxnwv9e0Js4eCJ/bfB5+JbFPAJp63ielAAP655dV7KLVbsBWORbmEABTFt2boGfkfjJG557Ov74P+nkN+mhrRsBogEXz4np9kwrm2Qye97bc5xPK1w/49nqlhoHfycd/+JwlTPmVXkje+X37uMUMdN9tdZ+x5w6U7VAAAAA==",src:"img/yekta-shadow-yektapour-960.webp",srcset:"img/yekta-shadow-yektapour-480.webp 480w, img/yekta-shadow-yektapour-960.webp 960w, img/yekta-shadow-yektapour-1600.webp 1600w",details:["img/yekta-shadow-yektapour-d1.webp","img/yekta-shadow-yektapour-d2.webp"],type:"Digital painting",desc:"A walking figure peeled back to the bone. Its shadow on the wall keeps the shape he used to have.",video:"",size:"",focus:[[50,50]],meta:[["Medium","Digital painting"]]},{slug:"solitary-reflection",title:"Solitary Reflection",year:"2023",medium:"Digital painting",link:"https://objkt.com/tokens/KT1QxHdNp7jBuLYbYr7njL7FtJHpCmPvbBxv/3",alt:"YEKTA, Solitary Reflection. Digital painting by Hossein Yektapour",w:2576,h:1659,lqip:"data:image/webp;base64,UklGRm4AAABXRUJQVlA4IGIAAADwAwCdASoYAA8APu1kqk4ppaQiMAgBMB2JYwC7AB9iyC2UG7x9TifAAP7lnccrpRouAZXsfop7T5g378kMesDvjkffz/yJ6IPQa2nl8o9s2p4HasxSuY0REhiY/+QRaMwAAA==",src:"img/yekta-solitary-reflection-yektapour-960.webp",srcset:"img/yekta-solitary-reflection-yektapour-480.webp 480w, img/yekta-solitary-reflection-yektapour-960.webp 960w, img/yekta-solitary-reflection-yektapour-1600.webp 1600w",details:["img/yekta-solitary-reflection-yektapour-d1.webp","img/yekta-solitary-reflection-yektapour-d2.webp"],type:"Digital painting",desc:"A seated figure sinks into the wall, one hand melting over his face while other hands reach for him from the plaster.",video:"",size:"",focus:[[50,50]],meta:[["Medium","Digital painting"]]},{slug:"the-last-dance",title:"The Last Dance",year:"2023",medium:"Digital painting",link:"https://objkt.com/tokens/KT1QxHdNp7jBuLYbYr7njL7FtJHpCmPvbBxv/2",alt:"YEKTA, The Last Dance. Digital painting by Hossein Yektapour",w:2576,h:2057,lqip:"data:image/webp;base64,UklGRnoAAABXRUJQVlA4IG4AAAAQBACdASoYABMAPu1qr1AppaQiqAqpMB2JZ2WRVWyJ2YUFfFh+K/qsAAD+74OMfMuiyvMgw9xYqf9eeUL05Izp/kmxEAN6rzuG2lH2QJjfie3oWJ/I13ZLzZFpvdF3tqGAHJ+JSoK+ZB0iKdQAAA==",src:"img/yekta-the-last-dance-yektapour-960.webp",srcset:"img/yekta-the-last-dance-yektapour-480.webp 480w, img/yekta-the-last-dance-yektapour-960.webp 960w, img/yekta-the-last-dance-yektapour-1600.webp 1600w",details:["img/yekta-the-last-dance-yektapour-d1.webp","img/yekta-the-last-dance-yektapour-d2.webp"],type:"Digital painting",desc:"A crucified body pulls free of the cross and dances on one foot toward the light, leaving the cloth behind.",video:"",size:"",focus:[[50,50]],meta:[["Medium","Digital painting"]]},{slug:"moment-of-liberation",title:"Moment of Liberation",year:"2023",medium:"Digital painting",link:"https://objkt.com/tokens/KT1QxHdNp7jBuLYbYr7njL7FtJHpCmPvbBxv/1",alt:"YEKTA, Moment of Liberation. Digital painting by Hossein Yektapour",w:2576,h:1449,lqip:"data:image/webp;base64,UklGRloAAABXRUJQVlA4IE4AAACQBACdASoYAA4APu1iqU2ppaOiMAgBMB2JYwC7MoADVJauEl/+nVJJqTNBrRAA/uMNGgrz4fS1NtR+F7LiPc+OL8/Jp6cbYke9V5wDaAA=",src:"img/yekta-moment-of-liberation-yektapour-960.webp",srcset:"img/yekta-moment-of-liberation-yektapour-480.webp 480w, img/yekta-moment-of-liberation-yektapour-960.webp 960w, img/yekta-moment-of-liberation-yektapour-1600.webp 1600w",details:["img/yekta-moment-of-liberation-yektapour-d1.webp","img/yekta-moment-of-liberation-yektapour-d2.webp"],type:"Digital painting",desc:"A body of muscle and bone torn forward by its own speed, a bullet flying just ahead of it.",video:"",size:"",focus:[[50,50]],meta:[["Medium","Digital painting"]]},{slug:"human-not-found-404",title:"HUMAN NOT FOUND - 404",year:"2026",medium:"Digital painting",link:"https://networked.art/hosseinyektapour/0x89d674eee7864df08052459e6d6341df5a51200f/2",alt:"YEKTA, HUMAN NOT FOUND - 404. Digital painting by Hossein Yektapour",w:1932,h:2576,lqip:"data:image/webp;base64,UklGRrIAAABXRUJQVlA4IKYAAACQBQCdASoYACAAPu1oqk8ppiOiMBgIATAdiWMAtsgyn9W6egp8pjSoZjoIdrYMKWWg9sloAAD0TzcMTXTxSzjaHrAtiGKTi1mjlhqsKAjrVBE5UsXCW5j0IhjrS53XIo3hGl9H3DcoCVYCbB71/A5KDN48cTMpyJhm3POzNYw/Pj7Ug+leFgmuwbrRYLVF8V2fj6SrhiGEX2JgTDVPQKafIHTSSAAA",src:"img/yekta-human-not-found-404-yektapour-960.webp",srcset:"img/yekta-human-not-found-404-yektapour-480.webp 480w, img/yekta-human-not-found-404-yektapour-960.webp 960w, img/yekta-human-not-found-404-yektapour-1600.webp 1600w",details:["img/yekta-human-not-found-404-yektapour-d1.webp","img/yekta-human-not-found-404-yektapour-d2.webp"],type:"Digital painting",desc:"A man with a face that has become a hollow, wrapped in network cable, holding up his fingers as if to prove he is still there.",video:"",size:"",focus:[[50,50]],meta:[["Medium","Digital painting"]]},{slug:"selves",title:"Selves",year:"2023",medium:"Digital painting",link:"https://networked.art/hosseinyektapour/cpl/8",alt:"YEKTA, Selves. Digital painting by Hossein Yektapour",w:1636,h:2576,lqip:"data:image/webp;base64,UklGRqYAAABXRUJQVlA4IJoAAAAQBgCdASoYACYAPu1wrFIppiQiqrgIATAdiWMAvVgLNuDFJHmHGoyi9JYbyBnNJwKmND8X0Y0CIAAA/uScEzzb2NDr4r12KI9seTkRiBNEDf84Qh2754pluiCz2ODxtmvQQbz5e2AnyEFAL5WqSA41IIELRweMDtBjPHk9YGyOyAy7DOxg742c8He82AEYoqMKRJk071BcA4AA",src:"img/yekta-selves-yektapour-960.webp",srcset:"img/yekta-selves-yektapour-480.webp 480w, img/yekta-selves-yektapour-960.webp 960w, img/yekta-selves-yektapour-1600.webp 1600w",details:["img/yekta-selves-yektapour-d1.webp","img/yekta-selves-yektapour-d2.webp"],type:"Digital painting",desc:"A great hand rises from the dark; its fingers are people holding each other up, consoling, turning away.",video:"",size:"",focus:[[50,50]],meta:[["Medium","Digital painting"]]},{slug:"dependence",title:"Dependence",year:"2023",medium:"Digital painting",link:"https://networked.art/hosseinyektapour/yekta-0e0b/64",alt:"YEKTA, Dependence. Digital painting by Hossein Yektapour",w:2012,h:2576,lqip:"data:image/webp;base64,UklGRtAAAABXRUJQVlA4IMQAAAAwBQCdASoYAB8APulmqU2pJiQiMBgMASAdCWIAnQWywn5kbQOaAfXWd8hEj76ovnNiYAD+9W37s8bW1VhUWLtDB4R115aT9p8DF0MjuxLAlb/IfSg3MckLgQQAO5wViFTcfOqWZFP/MwOmdA0GfvoCVit1HRqDwmB9/8Kh4hY/Ztb/6KlwEzmexhsTKPtquEuSktwLqwXdfO3V2RtqV90CFa9QndujDtPhpy5MBJRUlZkhorPGKIF5OxrAErlbIA7AP+AA",src:"img/yekta-dependence-yektapour-960.webp",srcset:"img/yekta-dependence-yektapour-480.webp 480w, img/yekta-dependence-yektapour-960.webp 960w, img/yekta-dependence-yektapour-1600.webp 1600w",details:["img/yekta-dependence-yektapour-d1.webp","img/yekta-dependence-yektapour-d2.webp"],type:"Digital painting",desc:"Two hollow figures grown into one another through roots and bone, a heart passed between them beneath a crescent moon.",video:"",size:"",focus:[[50,50]],meta:[["Medium","Digital painting"]]},{slug:"p",title:"P",year:"2022",medium:"3D sculpture",link:"https://networked.art/hosseinyektapour/simplelove/1",alt:"YEKTA, P. 3d sculpture by Hossein Yektapour",w:1932,h:2576,lqip:"data:image/webp;base64,UklGRmAAAABXRUJQVlA4IFQAAABwBACdASoYACAAPuFgqE2opaQiMAwBEBwJZwAAW+qrtFYbpZ4lQ9Nu+YTagAD+8MYMhJrlAgs2pZRldA37TRED5NcITftFnKVrVvy9Nn3LX4bgAAA=",src:"img/yekta-p-yektapour-960.webp",srcset:"img/yekta-p-yektapour-480.webp 480w, img/yekta-p-yektapour-960.webp 960w, img/yekta-p-yektapour-1600.webp 1600w",details:["img/yekta-p-yektapour-d1.webp","img/yekta-p-yektapour-d2.webp"],type:"3D sculpture",desc:"A clay figure falls headfirst onto a pedestal, a small blue bird perched on its finger. The only calm thing in the fall.",video:"",size:"",focus:[[50,50]],meta:[["Medium","3D sculpture"]]},{slug:"be",title:"Be",year:"2022",medium:"3D sculpture",link:"https://networked.art/hosseinyektapour/simplelove/7",alt:"YEKTA, Be. 3d sculpture by Hossein Yektapour",w:1932,h:2576,lqip:"data:image/webp;base64,UklGRn4AAABXRUJQVlA4IHIAAADQBACdASoYACAAPu1mqk8ppaOiKA1RMB2JZQDKAEXf3nb3W34SRi209hYhU8RIAAD+93dE9tlDg+DMHze2A6yOks9j6SZNjMK+trC+VV8ADk0r4NHrzGIXjQfzlk0GWOuJkbnYIK/xHoPPdh6ROojSkgA=",src:"img/yekta-be-yektapour-960.webp",srcset:"img/yekta-be-yektapour-480.webp 480w, img/yekta-be-yektapour-960.webp 960w, img/yekta-be-yektapour-1600.webp 1600w",details:["img/yekta-be-yektapour-d1.webp","img/yekta-be-yektapour-d2.webp"],type:"3D sculpture",desc:"A clay figure crouches on a pedestal and offers a small blue bird to the air. Stillness held in one hand.",video:"",size:"",focus:[[50,50]],meta:[["Medium","3D sculpture"]]}],Yo=[["X","https://x.com/hosseinyektapo1"],["Instagram","https://www.instagram.com/yektagrid/"],["YouTube","https://www.youtube.com/@yektapour"],["Linktree","https://linktr.ee/hosseinyektapour"]],ga="sonification.html",Qn=[{slug:"globus-sensation",title:"Globus Sensation",year:2026,date:"2026-10-27",src:"p/globus-sensation-8870e772/",img:"img/interactive/yekta-globus-sensation",w:960,h:960,desc:"An interactive painting: touch the melting man, and a face bursts onto the wall in blood, screams from far away, and slowly fades."},{slug:"bearer",title:"Bearer",year:2026,date:"2026-11-24",src:"p/bearer-712d7ed5/",img:"img/interactive/yekta-bearer",w:960,h:960,desc:"Interactive artwork. Speak and the paper crumples; fall silent and it opens again."},{slug:"the-voters-wall",title:"The Voters' Wall",year:2026,date:"2026-11-15",src:"p/the-voters-wall-8ab16fdc/",img:"img/interactive/yekta-the-voters-wall",w:960,h:960,desc:"Every voter who backed CHECKMEME: The Move, pinned to the wall."},{slug:"checkmeme-the-march",title:"CHECKMEME: The March",year:2026,date:"2026-11-15",src:"p/checkmeme-the-march-0af346d3/",img:"img/interactive/yekta-checkmeme-the-march",w:960,h:960,desc:"A game from CHECKMEME: The Move. Grow an army of memes on an endless chessboard, beat the old system, win meme cards."},{slug:"checkmeme",title:"CHECKMEME: The Move",year:2026,date:"2026-11-11",src:"p/checkmeme-2b3d66bf/",img:"img/interactive/yekta-checkmeme",w:1600,h:1412,desc:"An interactive painting for The Memes by 6529. Tap anything. Some things only happen at certain hours."},{slug:"futility",title:"Futility",year:2026,date:"2026-10-18",src:"p/futility-cbfd2de5/",img:"img/interactive/yekta-futility",w:1600,h:1195,desc:"An interactive painting: a man pushes a block against a wall, five blows bring it down, and behind it stands the same wall."},{slug:"an-image-listened-to",title:"An Image, Listened To",year:2026,date:"2026-10-13",src:ga,img:"img/interactive/yekta-an-image-listened-to",w:640,h:640,desc:"An interactive work that takes any image and turns it into sound and film, by looking at it the way a person does."}],Gn={WORKS:{pts:[[.3501,-1.0679],[.3356,-1.0557],[.315,-1.0414],[.291,-1.0207],[.2785,-1.0066],[.2661,-.9893],[.2542,-.9682],[.243,-.9429],[.2324,-.9117],[.2219,-.8743],[.2114,-.8321],[.201,-.7864],[.1905,-.7386],[.18,-.69],[.1693,-.6419],[.1584,-.5957],[.1473,-.5527],[.1359,-.5143],[.1234,-.4796],[.1097,-.4469],[.0952,-.4158],[.0803,-.3863],[.0655,-.358],[.0514,-.3309],[.0384,-.3045],[.027,-.2789],[.0177,-.2536],[.0109,-.2286],[.0061,-.2062],[.0027,-.188],[0,-.1583],[.0031,-.1274],[.007,-.1078],[.0126,-.0834],[.0198,-.0527],[.0287,-.0143],[.0405,.0353],[.0556,.0965],[.0733,.166],[.0929,.2408],[.1135,.3179],[.1346,.3941],[.1552,.4663],[.1747,.5315],[.1923,.5867],[.2073,.6286],[.2198,.6582],[.2306,.6792],[.2486,.6999],[.2713,.6943],[.2873,.6791],[.3066,.6618],[.3274,.6306],[.3381,.6107],[.349,.5891],[.36,.5666],[.371,.5442],[.382,.5226],[.3929,.5029],[.4037,.4857],[.4145,.4696],[.4254,.4528],[.4364,.4359],[.4474,.4193],[.4584,.4038],[.48,.3779],[.5009,.3628],[.5203,.3628],[.5378,.3776],[.5544,.4031],[.5713,.4351],[.5803,.4521],[.5898,.4692],[.6001,.4857],[.6114,.5037],[.6235,.5247],[.6364,.5478],[.6496,.572],[.6631,.5962],[.6765,.6194],[.6897,.6407],[.7023,.6589],[.7142,.673],[.7349,.6875],[.7587,.6909],[.7729,.6791],[.7883,.6533],[.7972,.6342],[.8073,.6107],[.8188,.58],[.8317,.5409],[.8455,.4953],[.86,.4454],[.8747,.3931],[.8893,.3403],[.9035,.289],[.9168,.2413],[.9289,.199],[.9394,.1643],[.9484,.1354],[.9562,.1096],[.963,.0866],[.969,.0666],[.9745,.0493],[.9844,.0231],[.9945,.0075],[1.0097,-.0033],[1.0253,.0049],[1.0377,.0404],[1.0464,.0706],[1.0573,.1107],[1.0708,.1659],[1.0869,.2377],[1.1049,.322],[1.1244,.4146],[1.1448,.5114],[1.1656,.6083],[1.1864,.7012],[1.2065,.7859],[1.2256,.8583],[1.243,.9143],[1.259,.9551],[1.2743,.9856],[1.289,1.0073],[1.3032,1.0217],[1.3308,1.0347],[1.358,1.0366],[1.3859,1.0393],[1.4139,1.0411],[1.4413,1.0341],[1.469,1.0209],[1.4979,1.0039],[1.5287,.9857],[1.545,.9763],[1.5616,.9661],[1.5785,.9552],[1.5959,.9434],[1.6135,.931],[1.6316,.918],[1.65,.9044],[1.6687,.8903],[1.6878,.8757],[1.7073,.8607],[1.7278,.8456],[1.7496,.8304],[1.7723,.815],[1.7956,.7991],[1.8189,.7826],[1.8419,.7651],[1.864,.7466],[1.885,.7267],[1.9043,.7053],[1.9216,.6821],[1.9374,.6567],[1.9527,.6289],[1.9672,.5991],[1.9807,.568],[1.993,.5359],[2.0039,.5034],[2.0131,.471],[2.0204,.439],[2.0257,.408],[2.0287,.3786],[2.0297,.3496],[2.029,.3201],[2.0266,.2905],[2.0224,.2611],[2.0164,.2324],[2.0086,.2046],[1.9988,.1781],[1.987,.1534],[1.9732,.1308],[1.9573,.1107],[1.9384,.0925],[1.916,.0756],[1.8908,.06],[1.8634,.046],[1.8345,.0337],[1.8047,.0233],[1.7747,.0149],[1.745,.0087],[1.7164,.0049],[1.6894,.0036],[1.663,.0049],[1.6356,.0087],[1.6078,.0149],[1.5801,.0233],[1.5528,.0337],[1.5265,.046],[1.5015,.06],[1.4784,.0756],[1.4575,.0925],[1.4394,.1107],[1.4236,.1308],[1.4093,.1531],[1.3967,.1776],[1.3857,.2037],[1.3765,.2312],[1.369,.2599],[1.3633,.2892],[1.3594,.319],[1.3574,.3489],[1.3573,.3786],[1.3592,.4093],[1.3632,.442],[1.3692,.4761],[1.377,.511],[1.3865,.546],[1.3977,.5804],[1.4105,.6137],[1.4248,.6451],[1.4404,.6741],[1.4573,.7],[1.4759,.7227],[1.4965,.7427],[1.519,.7606],[1.5431,.7767],[1.5684,.7915],[1.5949,.8054],[1.6223,.8189],[1.6503,.8323],[1.6787,.8461],[1.7073,.8607],[1.737,.8764],[1.7687,.893],[1.8018,.9099],[1.8359,.9269],[1.8702,.9433],[1.9044,.9589],[1.9379,.9731],[1.9701,.9856],[2.0006,.9959],[2.0287,1.0036],[2.0549,1.0089],[2.08,1.0126],[2.104,1.0145],[2.1269,1.0149],[2.1488,1.0136],[2.1696,1.0109],[2.1894,1.0066],[2.2083,1.001],[2.2261,.994],[2.243,.9857],[2.2589,.9767],[2.2876,.957],[2.3122,.9321],[2.3231,.9167],[2.333,.8987],[2.342,.8777],[2.3501,.8533],[2.3573,.825],[2.3631,.7913],[2.3672,.7517],[2.3699,.7076],[2.3715,.6601],[2.3725,.6107],[2.3731,.5606],[2.3736,.511],[2.3745,.4633],[2.3761,.4187],[2.3787,.3786],[2.3814,.3415],[2.3832,.3053],[2.3846,.2702],[2.3861,.2366],[2.3881,.2045],[2.3911,.1741],[2.3954,.1458],[2.4017,.1197],[2.4102,.096],[2.4216,.075],[2.436,.0566],[2.4532,.0406],[2.4727,.0268],[2.4941,.0153],[2.5169,.0058],[2.5406,-.0017],[2.5649,-.0074],[2.5891,-.0113],[2.6129,-.0136],[2.6359,-.0143],[2.6592,-.013],[2.6841,-.0093],[2.71,-.0034],[2.7363,.0043],[2.7624,.0136],[2.7877,.0243],[2.8114,.036],[2.8332,.0486],[2.8522,.0617],[2.868,.075],[2.8809,.0894],[2.8918,.1056],[2.9008,.1231],[2.9078,.1417],[2.9131,.1609],[2.9166,.1804],[2.9184,.1998],[2.9186,.2187],[2.9173,.2368],[2.9096,.2697],[2.8936,.3021],[2.8829,.3179],[2.8707,.3333],[2.8573,.3479],[2.8429,.3618],[2.8278,.3746],[2.8123,.3862],[2.7966,.3964],[2.7799,.4052],[2.7615,.4127],[2.7417,.4191],[2.7211,.4245],[2.6999,.429],[2.6786,.4328],[2.6576,.4359],[2.6373,.4385],[2.618,.4408],[2.6001,.4429],[2.5822,.4437],[2.563,.4428],[2.5432,.4406],[2.5237,.4377],[2.5053,.4346],[2.4748,.4301],[2.4573,.4357],[2.4765,.4519],[2.5053,.467],[2.5246,.4777],[2.5472,.4915],[2.5733,.5089],[2.6028,.5305],[2.6359,.5571],[2.6758,.5931],[2.7244,.6403],[2.7794,.6954],[2.8386,.755],[2.8997,.8158],[2.9604,.8745],[3.0184,.9278],[3.0715,.9722],[3.1173,1.0046],[3.1537,1.0214],[3.1809,1.023],[3.2015,1.0127],[3.2165,.9924],[3.2269,.9639],[3.2338,.9288],[3.2384,.889],[3.2416,.8462],[3.2445,.8023],[3.2482,.7589],[3.2537,.7179],[3.2599,.6755],[3.265,.6281],[3.2693,.577],[3.2728,.5236],[3.2758,.4694],[3.2785,.4158],[3.281,.3642],[3.2835,.316],[3.2863,.2727],[3.2894,.2357],[3.2928,.2035],[3.296,.1737],[3.2992,.1465],[3.3024,.1223],[3.3055,.1011],[3.3086,.0833],[3.315,.0586],[3.3293,.0589],[3.3382,.0842],[3.3426,.1022],[3.3467,.1235],[3.3504,.1478],[3.3535,.1748],[3.3559,.2042],[3.3573,.2357],[3.3577,.2723],[3.3573,.3158],[3.3561,.3644],[3.3543,.4165],[3.3522,.4701],[3.3497,.5235],[3.347,.575],[3.3443,.6228],[3.3417,.665],[3.3394,.7],[3.3373,.7291],[3.3351,.7549],[3.3328,.7775],[3.3305,.797],[3.3255,.8267],[3.3202,.8442],[3.3057,.8398],[3.2941,.8133],[3.2883,.796],[3.2832,.777],[3.2793,.7571],[3.2769,.7371],[3.2765,.7178],[3.2787,.7],[3.2832,.6814],[3.2893,.6601],[3.297,.6369],[3.3061,.613],[3.3167,.5895],[3.3284,.5674],[3.3413,.5478],[3.3553,.5317],[3.3702,.5201],[3.4029,.5147],[3.4219,.5208],[3.4423,.5314],[3.4639,.5455],[3.4863,.5621],[3.5093,.5801],[3.5325,.5986],[3.5556,.6165],[3.5782,.6328],[3.6001,.6464],[3.6235,.6592],[3.6499,.6732],[3.6779,.6877],[3.7064,.7022],[3.7341,.7161],[3.7596,.7286],[3.7816,.7393],[3.799,.7474],[3.81,.7507],[3.7794,.7346],[3.7561,.7225],[3.7296,.7085],[3.7013,.6931],[3.6727,.6768],[3.6453,.6603],[3.6206,.644],[3.6001,.6286],[3.5806,.6145],[3.5587,.6015],[3.5357,.5889],[3.513,.576],[3.4919,.5623],[3.4737,.547],[3.4598,.5295],[3.4516,.5091],[3.4503,.4852],[3.4573,.4571],[3.4752,.4222],[3.504,.3795],[3.5413,.3312],[3.5846,.2796],[3.6314,.2268],[3.6793,.175],[3.7258,.1263],[3.7684,.0831],[3.8048,.0474],[3.8323,.0214],[3.8517,.0037],[3.866,-.0091],[3.8827,-.0201],[3.8918,-.0031],[3.8979,.0286],[3.9037,.05],[3.9109,.0776],[3.918,.1129],[3.9251,.1544],[3.9323,.2005],[3.9394,.2496],[3.9466,.3001],[3.9537,.3506],[3.9609,.3994],[3.968,.4449],[3.9751,.4857],[3.9823,.5235],[3.9894,.5607],[3.9966,.5973],[4.0037,.6328],[4.0109,.667],[4.018,.6995],[4.0251,.7301],[4.0323,.7584],[4.0394,.7842],[4.0466,.8071],[4.0536,.8276],[4.0603,.8462],[4.0734,.8771],[4.0869,.8992],[4.1014,.9118],[4.1272,.9102],[4.147,.8891],[4.1574,.8739],[4.1682,.8569],[4.1793,.8391],[4.1906,.8214],[4.202,.8048],[4.2135,.7902],[4.2369,.7689],[4.2613,.7512],[4.2865,.7364],[4.3121,.7253],[4.3376,.719],[4.3626,.7186],[4.3871,.7255],[4.4115,.7375],[4.4363,.7518],[4.4619,.7656],[4.4886,.7773],[4.5161,.7914],[4.5443,.806],[4.5733,.8181],[4.6029,.8247],[4.6338,.8233],[4.6683,.8156],[4.6861,.8097],[4.7039,.8027],[4.7213,.7946],[4.7378,.7855],[4.7531,.7756],[4.7787,.7536],[4.7986,.7266],[4.8072,.7108],[4.8147,.694],[4.8211,.6766],[4.8263,.6589],[4.8301,.6413],[4.8332,.6079],[4.8297,.5787],[4.8199,.5516],[4.8044,.5259],[4.7835,.5016],[4.7576,.4787],[4.743,.4679],[4.7265,.4575],[4.7076,.4477],[4.6868,.4384],[4.6646,.4296],[4.6414,.421],[4.6179,.4126],[4.5943,.4042],[4.5713,.3959],[4.5493,.3873],[4.5287,.3786],[4.5088,.3699],[4.4884,.3616],[4.468,.3535],[4.4479,.3454],[4.4283,.3373],[4.4096,.3289],[4.3921,.32],[4.3761,.3106],[4.3501,.2893],[4.3319,.264],[4.3196,.2355],[4.3129,.2054],[4.3113,.1752],[4.3144,.1464],[4.3231,.1181],[4.3377,.0892],[4.3569,.0612],[4.3793,.0357],[4.4037,.0143],[4.4304,-.0038],[4.4603,-.0195],[4.4929,-.0318],[4.5277,-.0399],[4.5459,-.0421],[4.5644,-.0429],[4.5842,-.042],[4.6057,-.0397],[4.6284,-.0359],[4.6518,-.031],[4.6754,-.025],[4.6987,-.0182],[4.7211,-.0107],[4.7423,-.0026],[4.7617,.0057],[4.7787,.0143],[4.8084,.0336],[4.834,.0562],[4.8547,.0806],[4.8699,.1053],[4.8787,.1286],[4.8785,.1499],[4.8697,.1702],[4.8563,.1906],[4.8425,.2121],[4.8323,.2357],[4.8256,.2569],[4.8199,.2749],[4.815,.2966],[4.8108,.3289],[4.809,.3511],[4.8073,.3786],[4.8059,.4094],[4.8051,.4417],[4.8045,.4762],[4.8042,.5137],[4.8039,.5549],[4.8037,.6006],[4.8033,.6514],[4.8027,.7083],[4.8016,.7718],[4.8001,.8429],[4.798,.9279],[4.7953,1.03],[4.7922,1.1442],[4.7889,1.2657],[4.7854,1.3897],[4.782,1.5114],[4.7787,1.626],[4.7758,1.7286],[4.7734,1.8144],[4.7716,1.8786]],width:4.8787},CONTACT:{pts:[[.6364,-1.2136],[.6345,-1.165],[.6321,-1.1007],[.6292,-1.0242],[.6259,-.9385],[.6225,-.8472],[.6188,-.7533],[.6151,-.6602],[.6114,-.5711],[.6079,-.4893],[.6046,-.4182],[.6015,-.3542],[.5986,-.292],[.5959,-.2321],[.5931,-.1751],[.5904,-.1213],[.5874,-.0713],[.5843,-.0255],[.5809,.0156],[.577,.0516],[.5727,.0818],[.5681,.1054],[.558,.1332],[.5346,.138],[.5137,.1273],[.4894,.1093],[.4716,.0889],[.4527,.0663],[.4329,.0451],[.4127,.0278],[.3932,.0085],[.373,-.0105],[.3506,-.0254],[.3243,-.0325],[.2919,-.0287],[.2513,-.0175],[.229,-.0093],[.2063,9e-4],[.1835,.0129],[.1614,.027],[.1405,.0431],[.1214,.0614],[.1046,.0818],[.0892,.1055],[.0743,.1327],[.06,.163],[.0466,.1955],[.0344,.2295],[.0236,.2645],[.0145,.2998],[.0074,.3345],[.0025,.3682],[0,.4],[0,.4313],[.0021,.4635],[.0063,.496],[.0123,.5285],[.0202,.5605],[.0297,.5915],[.0407,.6209],[.0532,.6484],[.0669,.6734],[.0818,.6955],[.0987,.7152],[.118,.7335],[.1393,.7501],[.1623,.7649],[.1864,.7778],[.2112,.7887],[.2363,.7974],[.2613,.8038],[.2857,.8078],[.3091,.8091],[.3324,.8061],[.3564,.798],[.3809,.786],[.4055,.7713],[.4298,.7551],[.4537,.7387],[.4766,.7233],[.4982,.7102],[.5364,.6955],[.5664,.6956],[.59,.7042],[.61,.7195],[.6291,.7398],[.65,.7636],[.672,.7943],[.6933,.833],[.704,.8537],[.7149,.8745],[.7262,.8947],[.7505,.9308],[.7777,.9584],[.808,.9825],[.8404,1.0028],[.8736,1.0179],[.9066,1.0262],[.9386,1.0259],[.9698,1.0158],[1.0009,.9986],[1.0324,.9775],[1.065,.9557],[1.0989,.9356],[1.1333,.9151],[1.1685,.8935],[1.2051,.8703],[1.2435,.8452],[1.2637,.8318],[1.2851,.8185],[1.3082,.8055],[1.3325,.7924],[1.3574,.7791],[1.3824,.7651],[1.407,.75],[1.4307,.7336],[1.4529,.7155],[1.4732,.6953],[1.4909,.6727],[1.507,.6471],[1.5223,.6185],[1.5366,.5875],[1.5497,.5547],[1.5614,.5207],[1.5714,.4862],[1.5796,.4517],[1.5858,.4178],[1.5896,.3852],[1.5909,.3545],[1.5896,.3246],[1.5858,.294],[1.5796,.2632],[1.5714,.2328],[1.5614,.2031],[1.5497,.1747],[1.5366,.1478],[1.5223,.1231],[1.507,.101],[1.4909,.0818],[1.4734,.0655],[1.4536,.0514],[1.4321,.0394],[1.4092,.0294],[1.3852,.0213],[1.3607,.0149],[1.3358,.0102],[1.3111,.007],[1.287,.0051],[1.2637,.0045],[1.2403,.0051],[1.216,.007],[1.1912,.0102],[1.1662,.0149],[1.1415,.0213],[1.1175,.0294],[1.0945,.0394],[1.0731,.0514],[1.0536,.0655],[1.0364,.0818],[1.021,.101],[1.0066,.1231],[.9934,.1478],[.9815,.1747],[.971,.2031],[.9622,.2328],[.9551,.2632],[.9498,.294],[.9466,.3246],[.9455,.3545],[.9466,.3852],[.9498,.4178],[.9551,.4517],[.9622,.4862],[.971,.5207],[.9815,.5547],[.9934,.5875],[1.0066,.6185],[1.021,.6471],[1.0364,.6727],[1.0534,.695],[1.0724,.7144],[1.0931,.7314],[1.1153,.7467],[1.1387,.7608],[1.1629,.7742],[1.1878,.7874],[1.2131,.8011],[1.2385,.8157],[1.2637,.8318],[1.2893,.8502],[1.316,.8707],[1.3436,.8926],[1.3717,.9149],[1.4,.9369],[1.4284,.9578],[1.4565,.9768],[1.484,.9929],[1.5107,1.0055],[1.5364,1.0136],[1.5614,1.0175],[1.5862,1.0178],[1.6108,1.0151],[1.6349,1.0098],[1.6585,1.0023],[1.6815,.9929],[1.7036,.9821],[1.7247,.9704],[1.7448,.958],[1.7815,.9329],[1.8151,.9064],[1.8452,.8759],[1.871,.8385],[1.8821,.8164],[1.8918,.7915],[1.9,.7636],[1.9063,.731],[1.9103,.6931],[1.9126,.6512],[1.9134,.6065],[1.9134,.5605],[1.9128,.5144],[1.9121,.4694],[1.9117,.4269],[1.9121,.3882],[1.9137,.3545],[1.9159,.3249],[1.9183,.2973],[1.9207,.2717],[1.9233,.2482],[1.9293,.2073],[1.9365,.1745],[1.9455,.15],[1.9561,.1214],[1.9754,.1118],[1.9975,.1316],[2.0137,.15],[2.0347,.177],[2.0607,.2133],[2.0906,.2568],[2.1231,.3054],[2.1571,.3568],[2.1915,.409],[2.225,.4597],[2.2566,.5069],[2.285,.5483],[2.3091,.5818],[2.3295,.6093],[2.3477,.6339],[2.3639,.6557],[2.3784,.6746],[2.4035,.7038],[2.4251,.7214],[2.4553,.7259],[2.4798,.7049],[2.4929,.6762],[2.504,.6353],[2.509,.6102],[2.5137,.5818],[2.5176,.5472],[2.5204,.5049],[2.5224,.4567],[2.5238,.4048],[2.525,.3511],[2.5262,.2977],[2.5277,.2466],[2.5297,.1999],[2.5325,.1594],[2.5364,.1273],[2.5414,.1026],[2.5535,.0675],[2.5676,.0477],[2.5902,.0371],[2.6182,.0436],[2.6318,.0618],[2.6455,.0855],[2.6591,.1091],[2.6727,.1273],[2.6918,.15],[2.7104,.1698],[2.7323,.1758],[2.7571,.1552],[2.7722,.1256],[2.7906,.0911],[2.8166,.059],[2.8546,.0364],[2.8795,.0297],[2.9083,.0248],[2.9404,.0215],[2.975,.0195],[3.0114,.0185],[3.0489,.0181],[3.0867,.0182],[3.1242,.0185],[3.1607,.0185],[3.1955,.0182],[3.232,.0177],[3.273,.0176],[3.3166,.0179],[3.3607,.0184],[3.4034,.019],[3.4428,.0198],[3.4768,.0206],[3.5035,.0215],[3.5273,.0227],[3.4981,.0177],[3.4661,.0125],[3.4264,.0069],[3.3821,.002],[3.3362,-.0011],[3.2915,-.0012],[3.2512,.0028],[3.2182,.0119],[3.1955,.0273],[3.1819,.0493],[3.1739,.0769],[3.1704,.1095],[3.1705,.1459],[3.1733,.1855],[3.1779,.2273],[3.1834,.2706],[3.1887,.3143],[3.1931,.3578],[3.1955,.4],[3.196,.4436],[3.1957,.491],[3.1949,.5408],[3.1942,.5919],[3.1941,.6429],[3.1949,.6927],[3.1973,.74],[3.2017,.7836],[3.2085,.8222],[3.2182,.8545],[3.2315,.8812],[3.2482,.9035],[3.2676,.9221],[3.2891,.9371],[3.312,.9491],[3.3355,.9585],[3.359,.9656],[3.3818,.9708],[3.4227,.9773],[3.4571,.9799],[3.4886,.9767],[3.5187,.9644],[3.5493,.9399],[3.5652,.9221],[3.5818,.9],[3.5989,.8726],[3.616,.8398],[3.6333,.8024],[3.6507,.7613],[3.6685,.7176],[3.6866,.6721],[3.7051,.6258],[3.724,.5795],[3.7435,.5342],[3.7637,.4909],[3.785,.4456],[3.8077,.3951],[3.8314,.3416],[3.8557,.2871],[3.8801,.2338],[3.9044,.1838],[3.928,.1392],[3.9506,.1022],[3.9717,.0748],[3.9909,.0591],[4.0237,.0629],[4.0509,.1024],[4.0634,.1315],[4.0755,.1649],[4.0876,.2009],[4.1,.238],[4.1131,.2746],[4.1273,.3091],[4.144,.3461],[4.1638,.3898],[4.1855,.438],[4.2078,.4885],[4.2296,.5392],[4.2495,.5878],[4.2663,.6322],[4.2789,.6702],[4.286,.6996],[4.2794,.7246],[4.2473,.7072],[4.2244,.6878],[4.1983,.6642],[4.1702,.6385],[4.1411,.613],[4.1122,.5898],[4.0845,.5711],[4.0591,.5591],[4.0328,.5524],[4.0026,.5482],[3.97,.546],[3.9367,.5455],[3.9043,.5463],[3.8742,.5482],[3.8481,.5507],[3.814,.5565],[3.8271,.5635],[3.8731,.5685],[3.9029,.5719],[3.9351,.576],[3.9684,.5811],[4.0011,.5875],[4.0319,.5952],[4.0591,.6045],[4.0844,.6162],[4.1102,.6303],[4.1363,.6464],[4.1624,.6637],[4.1884,.6818],[4.214,.7001],[4.2391,.718],[4.2635,.7349],[4.2869,.7503],[4.3091,.7636],[4.3294,.7756],[4.3644,.7983],[4.3958,.8182],[4.4285,.8337],[4.4675,.8433],[4.4909,.8455],[4.5176,.8453],[4.5471,.8428],[4.5788,.8384],[4.6121,.8324],[4.6463,.8253],[4.6809,.8174],[4.715,.8092],[4.7482,.801],[4.7798,.7933],[4.8091,.7864],[4.8379,.7798],[4.8678,.7729],[4.8979,.7659],[4.9276,.7587],[4.956,.7514],[4.9822,.7443],[5.0056,.7373],[5.0403,.7241],[5.0525,.7055],[5.0242,.6855],[4.9934,.6756],[4.9606,.6716],[4.9304,.6775],[4.8966,.6986],[4.8783,.7124],[4.8594,.7267],[4.8401,.7404],[4.8206,.7521],[4.7822,.765],[4.7449,.7567],[4.7251,.7455],[4.7048,.7306],[4.6844,.7127],[4.6642,.6926],[4.6447,.6709],[4.6264,.6483],[4.6095,.6255],[4.5945,.6031],[4.5818,.5818],[4.571,.5611],[4.5611,.54],[4.5525,.5184],[4.5451,.4964],[4.5392,.4739],[4.5349,.4509],[4.5324,.4275],[4.5317,.4036],[4.533,.3793],[4.5364,.3545],[4.5424,.3282],[4.5509,.2998],[4.5618,.2699],[4.5746,.2393],[4.5889,.2088],[4.6046,.179],[4.6211,.1507],[4.6382,.1246],[4.6555,.1014],[4.6727,.0818],[4.6904,.0655],[4.7093,.0514],[4.7291,.0394],[4.7497,.0294],[4.7922,.0149],[4.8353,.007],[4.8773,.0045],[4.9186,.0088],[4.9602,.0204],[5.0017,.0376],[5.0221,.0478],[5.0424,.0587],[5.0623,.0701],[5.0818,.0818],[5.1012,.0954],[5.1207,.112],[5.1402,.1307],[5.1595,.1505],[5.1784,.1705],[5.1969,.1897],[5.2148,.2073],[5.232,.2223],[5.2637,.2409],[5.2915,.2429],[5.3162,.2333],[5.3384,.2158],[5.3586,.1944],[5.3773,.1727],[5.3913,.1481],[5.4002,.1181],[5.4089,.0867],[5.4224,.058],[5.4455,.0364],[5.4771,.0225],[5.514,.0137],[5.5578,.0087],[5.5829,.0071],[5.6102,.006],[5.6401,.0052],[5.6727,.0045],[5.7124,.0044],[5.7613,.0052],[5.8165,.0068],[5.8749,.0089],[5.9335,.0114],[5.9895,.014],[6.0399,.0167],[6.0816,.0192],[6.1117,.0212],[6.1097,.0186],[6.0815,.0135],[6.0447,.0079],[6.0023,.0028],[5.9575,-4e-4],[5.9136,-7e-4],[5.8736,.003],[5.8408,.012],[5.8182,.0273],[5.8046,.0497],[5.7959,.0784],[5.7912,.1123],[5.7898,.1503],[5.7906,.1912],[5.793,.2339],[5.796,.2773],[5.7987,.3201],[5.8003,.3614],[5.8,.4],[5.7989,.4369],[5.7986,.474],[5.7987,.5112],[5.799,.5483],[5.7992,.5852],[5.7988,.6219],[5.7977,.6582],[5.7954,.694],[5.7918,.7292],[5.7864,.7636],[5.7798,.7977],[5.7726,.8316],[5.7647,.8653],[5.7558,.8985],[5.7458,.9312],[5.7345,.9633],[5.7217,.9945],[5.7073,1.0247],[5.691,1.0539],[5.6727,1.0818],[5.6527,1.1082],[5.6313,1.1331],[5.6084,1.1567],[5.5838,1.1793],[5.5577,1.2011],[5.5298,1.2225],[5.5002,1.2438],[5.4687,1.2651],[5.4354,1.2868],[5.4,1.3091],[5.3615,1.3314],[5.3193,1.3531],[5.2742,1.3744],[5.2269,1.3956],[5.1784,1.417],[5.1295,1.4389],[5.0809,1.4615],[5.0335,1.4851],[4.9881,1.51],[4.9455,1.5364],[4.9049,1.5648],[4.8651,1.5953],[4.8261,1.6273],[4.788,1.6604],[4.7509,1.694],[4.7147,1.7278],[4.6797,1.7612],[4.6458,1.7938],[4.6132,1.8251],[4.5818,1.8545],[4.5511,1.8834],[4.5206,1.9129],[4.4906,1.9424],[4.4617,1.9715],[4.4341,1.9994],[4.4084,2.0258],[4.3849,2.0501],[4.364,2.0716],[4.3462,2.09]],width:6.1117}},un=[{slug:"every-wall-is-a-floor",title:"Every Wall Is a Floor: A Room With No Outside",date:"2026-12-22",excerpt:"On a painting of one room, one man and four gravities, and why there is no safe place to look at it from.",cover:{n:"00",w:1600,h:640,alt:"YEKTA, Every Wall Is a Floor. The same man four times in one room, a red thread and a giant cockroach"},intro:`Every Wall Is a Floor is a digital painting of one room, seen from above.

There is one man in it. He is there four times.

On each side of the room, down is somewhere else. So each version of him is right about where the ground is, and none of them agree.`,sections:[{n:"01",ih:895,h:"1. One man, four floors",alt:"YEKTA, Every Wall Is a Floor. The full painting",t:`I built this painting the way you build a stage: a room, some furniture, a man.

But I gave every wall its own gravity. What is a wall for one of him is a floor for another. The door, the window and the desk all obey a different down.

It is several places in one place, and several hours at once. Turn your head and one of them becomes normal. The other three start to fall.`},{n:"02",ih:1584,h:"2. The one who falls",alt:"The largest figure, upside down, mouth open, arms spread",t:`The biggest body in the room is upside down, arms thrown open, mouth wide.

Rotate the painting and he is only a man lying on his back. He isn't falling. The room is.

Most panic feels like this from the inside. You are sure that you are the one who slipped, and it never occurs to you that the floor has moved.`},{n:"03",ih:900,h:"3. The one who hides",alt:"The man pressed against a cabinet under the window",t:`Under the window, he has turned his back to us. He presses himself against a cabinet, one hand on top of it.

The cabinet is half open, and it is dark inside. There may be room for him in there.

The window is right above him, and he isn't looking at it. When you are hiding, a window is not a way out. It is one more place to be seen from.`},{n:"04",ih:1200,h:"4. The one who sleeps",alt:"The sleeping man curled in the pool of light, beside an empty chair and a bottle",t:`In the middle, in the only pool of light, he sleeps, curled as small as a grown man can get.

An empty chair. An empty bottle. A few books, one of them left open.

He is the quietest thing in the painting, and everything else turns around him. I sometimes wonder if the other three are what he is dreaming. Or if he is what they are trying to get back to.`},{n:"05",ih:1520,h:"5. The one who watches",alt:"The older man at the desk, a thread around his neck",t:`At the desk sits the oldest of them. Grey hair, tired eyes, a red thread resting around his neck.

He is the only one who seems to know what is going on. He doesn't scream and he doesn't hide.

He looks away. Knowing hasn't made him free. It has only given him a chair.`},{n:"06",ih:1199,h:"6. The painting inside the painting",alt:"A small painting on the desk that shows the same room",t:`Look at what is in front of him.

It is this painting. The same room, the same light on the floor, the same men, leaning on the desk inside the room it shows.

So the one who watches is also in the picture he is watching. And if he can't get out by looking, neither can we. You bent closer to see it. Now you are the next one in line.

The observer is never outside the scene.`},{n:"07",ih:895,h:"7. Composition: light before story",alt:"The painting reduced to blurred light and dark",t:`This is the painting with the story taken out. Only light and dark are left.

The lightest shape is the pool on the floor. The darkest is the insect in the corner. Everything in between is kept in a narrow range of greys, so nothing else competes.

That contrast decides the order in which you read the room. The eye is pulled to the light, finds the sleeper, and only then starts to ask what the dark thing is.

The walls are left almost empty for the same reason. Rest is what makes the detail audible. The only loud color, an acid yellow, sits on the seams, exactly where one gravity ends and the next begins.`},{n:"08",ih:895,h:"8. Composition: two weights and a small one",alt:"The falling man, the cockroach and the sleeper isolated from the rest of the painting",t:`A room with four different downs could easily fall apart. It needs a scale.

On the left, the falling man: huge, pale, open. On the right, the cockroach: huge, dark, closed. They are the two weights, and they pull in opposite directions.

Between them, the sleeper, a fraction of their size. He is what holds the balance. Take him out and the painting becomes a fight between two monsters. With him there, it is about what they are both leaning over.

The floor itself is tilted into a diamond, so no edge of the room lines up with the edge of the frame. Your body notices before you do.`},{n:"09",ih:895,h:"9. Composition: the thread is the path",alt:"The painting in grey with only the red thread left in color",t:`The red thread runs through much of my work. Here it also does a job. It tells your eye where to go.

It starts at the hand of the man who falls, crosses his body, loops over the floor to the one who hides, comes down to the one who watches, and ends at the cockroach.

Follow it and you have walked the whole room, one gravity after another.

Then notice who it leaves out. It goes all the way around the sleeper and never touches him.`},{n:"10",ih:872,h:"10. Composition: the second image",alt:"The pool of light on the floor beside the same area blurred, where it reads as a skull",t:`Now step back, or half close your eyes.

The pool of light is a skull. The chair is one eye. The sleeping man is the other. The bottle is the nose, and the books are the teeth.

I wanted it to arrive late. If you see it first, it is only a symbol. If you see it after you have met the man, you realize that he has been sleeping inside it the whole time.

A painting that gives you everything at the first look has nothing left to say at the second.`},{n:"11",ih:877,h:"11. The one who was here first",alt:"The cockroach at the edge of the room with the red thread at its mouth",t:`And then the cockroach, bigger than any of them, on the only side of the room where nobody lives.

It isn't attacking. It is just there, with the end of the thread at its mouth.

Look at the arm of the man who falls. He has the same insect tattooed on it. So does the one who hides. So does the one who watches. Whatever it is, it did not come in through the door. They were already carrying it.

For it, by the way, nothing here is strange. A cockroach has never needed to ask which wall is the floor.`},{n:"12",ih:900,h:"12. How the room filled up",alt:"An unfinished stage: two men painted, the other two still lines",t:`The cockroach was painted before the room was. When the rest was still only lines, it was already there, finished and waiting.

Then the men arrived, one at a time. First the one who watches. Then the one who falls. Then the sleeper. The one who hides came last, which seems right.

For a long while the painting looked like this: two men with weight and skin, and two who were only outlines. The same person, present in some of his lives and not yet in the others.

Everything is painted by hand, stroke by stroke.`},{h:"No outside",t:`We like to think there is a place to stand where we can see our life clearly. Outside of it, a little above it, the way we look down into this room.

I don't think that place exists. There is only another wall, and somebody standing on it, sure that it is the floor.

Which one of him are you tonight?`}],sign:"YEKTA."},{slug:"late-hours",title:"late hours: Music for the Hours After Midnight",date:"2026-12-07",excerpt:"How an album of eight tracks was built from nothing: no samples, no loops, no recorded instruments. Only rules, a studio made for it, and a coil of red thread to play it on.",cover:{n:"00",w:1600,h:640,alt:"late hours by YEKTA. A turntable where the record is a coil of red thread, a thread running from the needle to the tracklist"},intro:`late hours is an album of eight lofi and bedroom pop tracks, twenty minutes and thirty six seconds long, for the part of the night when everyone else is asleep and you are still awake.

Every sound on it was made in Yekta, a music studio for the browser that I built step by step, by vibe coding, while making this album.

There is not a single sample, ready made loop or recorded instrument on it. This is how it went from a feeling to eight finished tracks.`,sections:[{h:"1. Eight tracks, one night",t:`Read the titles in order and they tell a night.

Lights Off. Paper Moon. 3 AM Kitchen. Static Hearts. Rain on the Bus. Empty Street. Slow Orbit. Goodnight, Again.

You turn off the light, but sleep doesn't come. The moon looks flat, like something cut from paper. At three you are standing in the kitchen without knowing why. Old feelings come back as noise. Rain on a bus window. A street with nobody in it. Thoughts circling the same point, slowly.

And then the last word: Again. It is not one night. It is the night that keeps coming back.`},{h:"2. A mood, not a song",t:`It didn't start with a melody. It started with a mood.

Soft production. A texture like an old cassette. High frequencies muffled. Very few instruments, drums that don't ask for attention, a lot of repetition, and the feeling of a small room.

Those few qualities became the one law of the whole album: nothing sharp, nothing crowded, nothing big.

First came a single test track. 80 BPM, D major, four chords: Dmaj7, Bm7, Gmaj7, A6. When it felt right, it stopped being a song and became a recipe, one that could make eight different tracks from the same family.`},{h:"3. A studio made of cards",t:`Yekta is built from cards. Each card is a complete instrument, and nothing has to be wired together.

For this album I used its own cards for beats (kick, rim, hats), for voices (bass and melody) and a guitar card for arpeggios. Three modules from NAVA joined them: FM6 for the electric piano, POLY for the pads, and NOISE LAB for record crackle and rain.

Every card carries its own effects: tape, for wobble and age; a filter; a delay locked to the tempo; and a bitcrusher.

Each track is a Yekta project, and the project file sits next to its MP3, so any track can be opened and changed later.`},{h:"4. From one track to an album engine",t:`Instead of building eight projects by hand, I made an album generator.

For each track it takes one short sheet: the name, the key, the mode (major, minor or dorian) and the tempo. A loop of four chords. Which sounds play keys, arpeggio and melody. A style for bass, keys, arpeggio and drums. The range and density of the melody, and a single number, a seed, that makes the melody its own.

From that sheet it builds nine cards (kick, rim, hats, bass, keys, arpeggio, melody, pad and vinyl) and lays them out on the timeline.

I write the rules. The engine plays them.`},{h:"5. Chords that slide into each other",t:`Every track turns on a four bar loop of seventh and sixth chords, the familiar color of lofi.

Lights Off is Fmaj7, Am7, Dm7, Bbmaj7. Rain on the Bus is Cmaj7, Em7, Fmaj7, Fm6. That last chord is borrowed from the minor key, and it is where the homesick feeling comes from.

The voicing is automatic. The notes of each chord stay in the middle of the keyboard, roughly D3 to G4, and each chord moves an octave up or down to sit as close as possible to the one before it.

So the chords don't jump. They slide.`},{h:"6. Melodies with a few simple rules",t:`The melodies are written by an algorithm, but one that follows a few musical rules.

Each bar picks one of a handful of simple rhythms, with fewer notes in the slower tracks. On strong beats and long notes, it lands on the nearest note of the chord. The other notes move in steps, one or two degrees of the scale, so the line stays singable. The fourth bar of every phrase is one long note, like a singer taking a breath. The chorus follows the same rules, five semitones higher and a little busier.

Most melodies are played by a soft sine voice with glide, close to humming. In Paper Moon a clean guitar takes over. In Static Hearts, a bell.`},{h:"7. A rhythm that limps a little",t:`The bass has four styles. Full: a long root note with its fifth. Syncopated: off the beat. Walking: a gentle jazz walk, used in 3 AM Kitchen. Sparse: one long note a bar, used in the interlude.

The keys hold chords long, play them in pairs, in a soft staccato, or slightly ahead of the beat. The arpeggio plays the chord an octave higher, on clean guitar or bell, in eighths, sixteenths, or slowly.

The drums have four styles too: lofi (a simple kick, rim on two and four), boom bap, shaker (very quiet sixteenth hats) and barely there.

The hats run on probability. Each weak hit plays only about 78 percent of the time, so the loop is never exactly the same twice. Swing sits between 16 and 26 percent, enough to make the groove limp in a human way.`},{h:"8. Tape and a small room",t:`Three things build the feeling of tape and a small room.

A tape effect on every instrument: a slow wobble in pitch, soft saturation, the highs pulled down. A filter on the bright sounds, so the kick, the keys and the pad are a little muffled. And on the master, the high frequencies come down about 5 dB while a gentle compressor holds everything together.

Under all of it there is a very quiet layer of record crackle. In Rain on the Bus, rain takes its place.`},{h:"9. The shape of a track",t:`Most tracks are 52 bars long, in the same order. An intro of keys and crackle. A verse, where the drums come in quietly. A chorus, with the pad and a higher melody. Verse and chorus again. A short, bare bridge. A last chorus. An outro.

Two tracks break the pattern. Empty Street is a 24 bar interlude with no drums at all. Goodnight, Again has a longer ending, to close the album slowly.`},{h:"10. Measured, not guessed",t:`Each track was rendered offline by Yekta's own audio engine, taking between twenty seconds and two and a half minutes. All of them were normalized to minus 14 LUFS with a peak ceiling of minus 1 dBTP, with a 0.4 second fade in and a five second fade out.

Because a machine played this album, every track was measured on its own. Tuning: within one to three cents of standard pitch. Key: 74 to 82 percent of the note energy inside the scale, the rest coming from drums, noise and the color notes of the seventh chords. Loudness: the interlude came out slightly louder and was brought down 1.5 dB so the album flows as one piece. Brightness: less than half a percent of the energy sits above 5 kHz.

The sounds are dark and soft on purpose.`},{n:"01",ih:1600,h:"11. One window still lit",alt:"The cover of late hours by YEKTA. A large moon in a dark blue sky, a window with one warm light, a thin line crossing like a wave",t:`The cover was designed in HTML and CSS and turned into an image.

A moon. A window with the warm light of a lamp inside. A thin wave. A fine grain, like film.

Everything is asleep except that one light. Someone is still up. This album is for that person.`},{n:"02",ih:900,h:"12. A record made of thread",alt:"The late hours player. A coil of red thread on a dark turntable, the moon from the cover at its center",t:`I didn't want late hours to sit in a playlist like any other file. I wanted it to live the way my paintings do.

So it has its own turntable, also built by vibe coding. The record on it is not vinyl. It is a coil of red thread, the same red thread that runs through my paintings, wound turn by turn around the moon from the cover.

The needle doesn't read grooves. It rests on thread.`},{n:"03",ih:900,h:"13. Listening unwinds it",alt:"The player halfway through a track. The red coil has unwound to a small ring around the center",t:`When a song plays, the thread unwinds.

The coil gets smaller as the track goes on. What is left on the turntable is what is left of the song. When it ends, only the moon remains. Choose another track and the thread winds itself back.

Late at night, time feels like this. You don't see it pass. You just notice how little is left.`},{n:"04",ih:902,h:"14. A thread to the song",alt:"A red thread running from the needle of the turntable to the track playing in the list",t:`From the tip of the needle, a single loose thread runs out of the turntable and ties itself to the song that is playing.

When the music is quiet, it hangs still. When the music moves, it trembles with it.

Like my interactive works, the piece only comes alive when someone is there. It is not finished until you are part of it.`},{h:"15. What it doesn't have yet",t:`There is no voice on late hours. Yekta can't make a singer yet, so the melodies are hummed by a synth or played by an instrument. The piano and guitar are synthesized, not recorded. And the melodies work, but none of them is yet the one line that stays in your head for days.

Adding a real voice, even a few quiet lines, is the next step.

Every track keeps its project file, so none of this is final. Any song can still be opened, changed, and given a voice.`},{h:"16. How to listen",link:{href:"/music/late-hours/",label:"Listen to late hours"},t:`Late, if you can. With headphones. From the first track to the last, without skipping.

Let the thread unwind.`}],sign:"YEKTA."},{slug:"the-studio-is-a-school-for-living",title:"The Studio Is a School for Living.",date:"2026-12-04",excerpt:"Lessons from making art that apply to everything else. An essay by YEKTA.",cover:{n:"00",w:1600,h:640,alt:"The studio is a school for living. Lessons from making art that apply to everything else. An essay by YEKTA"},intro:`We usually think art teaches us about art: color, composition, technique.

But the longer you make things, the more you notice something strange.

The lessons that help you finish a painting are the same lessons that help you get through a hard year, a failed plan, a change nobody around you understands.

The studio turns out to be a school for living. Here's what it keeps teaching.`,sections:[{n:"01",ih:640,h:"1. Nothing means anything until someone gives it meaning",alt:"A plain object on a pedestal, beside a single line",t:`In 1917, Marcel Duchamp bought an ordinary urinal from a plumbing store, signed it with a fake name, called it Fountain and submitted it to an exhibition.

People were furious. Today it's considered one of the most influential artworks of the century.

Not because of the object. Because of the decision. The artist's job wasn't only making the thing. It was choosing it, and deciding what it means.

The same is true of everything that happens to us. A lost job, a failed project, a year that went wrong: none of it arrives with a label. We put the label on it.

Maybe some of what you've been calling an ending was only raw material, waiting for a different pedestal.`},{n:"02",ih:640,h:"2. The same thing can be a lullaby or a war song",alt:"A circle between two curves, one grey and one red",t:`Every artist knows how flexible meaning is.

The same image can feel tragic or hopeful depending on what sits next to it. The same chords can soothe a child or march an army.

My interactive work is built on this idea. The painting doesn't fully decide its meaning on its own. The viewer's hand finishes the conflict.

Meaning isn't stored inside things. It happens between the thing and the one who looks at it.

That's a powerful thing to remember when you look at your own life.`},{n:"03",ih:640,h:"3. Every original voice starts as an echo",alt:"Concentric circles, the smallest one drawn in red",t:`As a teenager, Charlie Parker slowed down records of the saxophonists he admired and learned their solos note for note. Before he changed jazz, he was a copier.

For generations, young painters stood in front of the old masters in museums and copied them stroke for stroke, to train the eye and the hand.

There's no shame in learning from others. Success leaves clues.

Borrow on purpose. Study the people who live and work the way you want to, slowly and carefully, until what's left is only you.

We don't become ourselves by avoiding everyone else. We become ourselves by absorbing the best of them, and moving past it.`},{n:"04",ih:640,h:"4. Disappointment means your taste is ahead of your skill",alt:"A rising curve that stays below a red line above it",t:`Almost every artist knows the feeling: you finish something and it isn't what you saw in your head.

That disappointment isn't proof you're bad. It's proof you can see further than you can currently reach.

The great choreographer Martha Graham called it a divine dissatisfaction: a blessed unrest that keeps an artist moving.

That gap between vision and ability is exactly where most people quit.

Hear the disappointment differently: not “I'm not good enough”, but “I can see the mountain.” The gap closes one piece of work at a time.`},{n:"05",ih:640,h:"5. Growth will disappoint someone who loved the old you",alt:"A scattered field of dots inside a frame, with one red line leaving it",t:`In 1965, Bob Dylan, the hero of folk music, walked onto a festival stage with an electric guitar. People booed.

He didn't go back. The next fifty years of his work came from that choice.

Every artist who grows leaves someone behind who preferred the earlier version. The collector who wanted the old style. The audience that wanted more of the same.

It happens in life too. People get comfortable with a certain version of you.

Keep loving them. But don't stay small just to stay familiar. The boos often just mean you've walked past the edge of the old map.`},{n:"06",ih:1017,h:"6. The middle always looks like failure",alt:"YEKTA, Drained Flesh in progress: the man fully painted, the mannequins beside him still only lines",t:`Every painting has a stage where it looks worse than the blank canvas did. Big shapes, mud, half decisions. Nothing looks right.

This is a moment from my painting Drained Flesh: one figure finished, the rest still only lines. At that stage, you can't tell if you're making something strong or something broken.

Even the most beloved films have gone through phases so bad their makers threw most of it away and started again.

The middle never looks like the end. If you judge the middle as if it were the finished piece, you'll quit every time.`},{n:"07",ih:883,h:"7. The middle is where you're being made",alt:"Drained Flesh in progress: the mannequins as loose lines, and later, slowly gaining form",t:`This is true far beyond the canvas.

The second year after changing careers, when the excitement is gone and the reward hasn't arrived. Rebuilding after a loss. Following a vision only you believe in.

From the inside, a mess and a middle look exactly the same.

The only difference between people who make it through and people who don't: one of them kept painting.

You don't need to know how it ends. You only need to fix one scene, sharpen one detail, show up the next morning.`},{n:"08",ih:640,h:"8. Make something bigger than your lifetime",alt:"A tall stack of blocks, one of them outlined in red",t:`In 1883, Antoni Gaudí took over the design of the Sagrada Família in Barcelona. He spent the rest of his life on it, knowing he would never see it finished.

Generations of builders who never met him kept working from his plans long after his death.

The great cathedrals were built that way: stone laid by people who knew their grandchildren would finish the walls. Details carved high in towers that no one on the ground would ever see.

A life built only around our own lifetime is a very small canvas. It ends when we do.`},{n:"09",ih:640,h:"Lay one brick",alt:"A single red brick laid on a long line",t:`The work that matters most is often the work we never see reach people. The painting someone discovers a hundred years from now. The idea that a student carries further than you ever could.

That changes how every day of work feels. Every brick matters, because it's going into something larger than you.

So here's the question I'm leaving with myself, and with you:

What are you building that you won't live to see finished?

If the answer is nothing yet, start this week. Lay one brick.

Which of these has your own work taught you?`}],sign:"YEKTA."},{slug:"your-next-collector-doesnt-follow-you-yet",title:"Your Next Collector Doesn't Follow You Yet.",date:"2026-12-01",excerpt:"Why followers matter less than ever, and what matters instead. An essay by YEKTA.",cover:{n:"00",w:1600,h:640,alt:"Your next collector doesn't follow you yet. Why followers matter less than ever, and what matters instead. An essay by YEKTA"},intro:`For years, artists were told the same thing: build your following first.

Thousands of followers before anyone takes you seriously. Years of posting into silence before anything happens.

That world is gone.

We don't really live in social media anymore. We live in interest media. And for artists, that changes almost everything.`,sections:[{n:"01",ih:640,h:"1. Followers matter less than ever",alt:"A small red square at the center of a burst of lines, far beyond a faint circle of followers",t:`In the old system, your work reached the people who followed you. If you had 73 followers, 73 people might see it.

Now platforms show work to whoever is likely to be interested in it, regardless of who follows whom.

An artist with a huge following might post a piece and reach a few hundred thousand people.

An artist with almost no followers can post the right piece and reach even more, if it genuinely moves people.

Your audience isn't the people who already follow you. It's everyone who would care, and hasn't found you yet.`},{n:"02",ih:640,h:"2. One piece can change everything",alt:"A row of empty frames with one outlined in red",t:`This is the part most artists still don't believe.

One painting. One process video. One honest post about why you made something.

Shown to the right strangers, it can bring the collector, the curator, the collaborator, the opportunity you've been waiting years for.

You don't need everyone. You need the right one. And you can't be found by them if you never post.`},{n:"03",ih:640,h:"3. It's free. Stop treating it like it isn't.",alt:"A red point radiating over an open curve, like a stage seen by everyone",t:`Think about what artists used to need just to be seen: a gallery, a printed catalogue, an exhibition, a critic, a magazine feature.

Today you can show your work to the whole world for nothing.

If you had told artists fifty years ago that this would exist, they would have lost their minds.

So much opportunity. So little consistency. The tool is free. The only cost is showing up.`},{n:"04",ih:640,h:"4. The algorithm didn't change us. It exposed us.",alt:"A phone like mirror showing a small figure",t:`It's easy to blame platforms for everything wrong with attention.

But your feed is mostly a mirror. It shows you what you already pay attention to.

The same is true in reverse. If the work you post doesn't reach anyone, it's rarely a conspiracy. Usually it's not yet clear who it's for, or why they should stop.

Complaining about the algorithm is easy. Making work people actually stop for is the real job.`},{n:"05",ih:640,h:"5. The barbell: digital on one side, human on the other",alt:"A barbell with a plain weight on one end and a red ring on the other",t:`We're heading into a strange split.

On one side: an explosion of digital, AI and endless content.

On the other: a growing hunger for real, physical, human experiences. Exhibitions. Studio visits. Meeting the artist. Holding the work.

The middle is where artists disappear. The ones who thrive will go deep on one side, or build a bridge between both.

If you hate technology, fine. Then be exceptional in the physical world. If you love it, go all in. But don't stay passive in between.`},{n:"06",ih:640,h:"6. Use digital to go analog",alt:"A screen connected by a red dotted line to a small house with people inside",t:`Here's the bridge I find most interesting.

Use your posts, videos and live streams not just to be seen, but to bring people closer: a studio visit, a small meetup, a conversation, a show.

People are lonelier than ever. Many of them would love to sit in a room with an artist and talk about the work.

The screen gets their attention. The room earns their trust.`},{n:"07",ih:640,h:"7. Go live",alt:"A video camera with a red recording light and a few scattered dots",t:`Live streaming is one of the most underused tools for artists.

A painting session. A process walk through. A conversation about an idea while you work.

The first time, maybe three people show up. Next time, fifteen. Then someone who had never heard of you stays for an hour.

It feels like a waste of time until the day it isn't. And some platforms push live streams to strangers, not just followers. That's free exposure, every time you press the button.`},{n:"08",ih:640,h:"8. Every post is research",alt:"A row of bars with one tall red line",t:`Most artists post to be seen. The smartest ones also post to learn.

Every post tells you something: which images stop people, which ideas they share, which details they ask about, which parts of a process video make them stay.

You don't know what your audience truly cares about until you watch how they react.

The data won't tell you what to make. But it will tell you what to talk about, and what you've been underestimating.`},{n:"09",ih:640,h:"9. Own your corner of the world",alt:"A red circle drawn around a few points in a scattered field",t:`Don't try to talk about everything. Become the most interesting voice in your own territory.

Your process. Your obsessions. Your materials. The ideas that keep returning in your work. The artists, books and places that shaped you.

Interview other artists. Explain a technique. Show what nobody else shows.

When someone wants to understand your corner of the art world, your name should be the one that comes up. Increasingly, that's also how AI search will decide who to recommend.`},{n:"10",ih:640,h:"10. Not comfortable on camera? Write.",alt:"A written page with a red line at the top",t:`Not everyone wants to be on video. That's fine.

Some of the most powerful work an artist can share is written: essays about why the work exists, what it means, what you got wrong along the way.

Newsletters, long posts, articles on your own site.

Writing builds something video can't: depth. And depth is what turns a viewer into someone who truly follows your work.`},{n:"11",ih:640,h:"11. Don't let two comments stop you",alt:"A square with a red point at its center, small arrows glancing off it",t:`Many artists stop posting because of one or two cruel comments.

Think about who writes those comments: someone who spends their time finding strangers online to put down.

That says everything about them and nothing about you.

Feel sorry for them. Then post again tomorrow.`},{n:"12",ih:640,h:"Attention is the asset",alt:"An eye with a red iris",t:`AI will make content cheap. Infinite images, infinite posts, infinite noise.

When everything can be generated, the things that rise are the things that can't be faked: a real person, a real hand, a real point of view, showing up again and again.

Attention is the only asset. Authenticity is how you keep it.

Your next collector is out there right now, scrolling. They don't follow you yet.

Give them something to find.

What's stopping you from posting the work you're already making?`}],sign:"YEKTA."},{slug:"bearer",title:"Bearer: What the Body Carries",date:"2026-11-27",excerpt:"On a painting of a man suspended in empty space, wrapped in a red thread that was never his to hold.",cover:{n:"00",w:1600,h:640,alt:"YEKTA, Bearer. A man biting his own arm, a red thread running down from above"},ia:"bearer",intro:`A bearer is someone who carries something. A message, a load, a responsibility. Sometimes a wound.

In this painting, a heavy man hangs in empty space, folded into himself. A single red thread runs down from above, wraps around his body, and falls away below him.

He is not tied to anything. There is no wall, no floor, no hook. And still he cannot get free.`,sections:[{n:"01",ih:2263,h:"1. A body with nowhere to stand",alt:"YEKTA, Bearer. A heavy man suspended in empty space, wrapped in a red thread",t:`There is no room in this painting. No floor, no horizon, no place to rest. Only a stained, worn surface and a body floating in front of it.

The man is not falling and not rising. He is held, somewhere in between, by a thread so thin it should not be able to hold anything at all.

That is the first thing the painting asks: what keeps a person suspended, when nothing around them is solid?`},{n:"02",ih:1600,h:"2. Biting down",alt:"His face pressed into his own arm, eyes shut tight, teeth biting down",t:`His eyes are shut hard. His face is pushed into his own arm, and he is biting down on it.

It is the gesture of someone who has decided not to make a sound. Pain swallowed instead of spoken.

The scream is there. It just has nowhere to go but back into the body.`},{n:"03",ih:1e3,h:"3. It comes from above",alt:"The red thread descending from the top of the painting toward his shoulder",t:`The thread enters from the top edge of the painting. We never see where it begins.

That is deliberate. Some of what we carry was handed down to us before we could choose: by family, by place, by history, by the people who came before.

It arrives from outside the frame, and it lands on the shoulders.`},{n:"04",ih:1600,h:"4. The hand that holds nothing",alt:"His clenched hand beside the red thread, not holding it",t:`Look at his hand. It is clenched, right beside the thread, but it is not holding it.

The thread doesn't need his grip. It holds him. Whatever he is carrying, he never picked it up, and he cannot put it down either.

That clenched, empty hand is the center of the painting for me. All the strength in the body, and nowhere to put it. Most of us know that feeling: a grief, a duty, a story about ourselves that wraps around us whether we hold on or not.`},{n:"05",ih:1292,h:"5. Flesh as weight",alt:"Close up of the painted belly and thighs, heavy strokes in pink, green and grey",t:`The body is painted heavy on purpose. Thick, uneven strokes. Skin in bruised pinks, greys and greens, the colors of flesh that has been carrying something for a long time.

Weight is the subject here, not beauty. You should feel the mass of him, and wonder how a thread that thin can hold it.`},{n:"06",ih:1778,h:"6. Wrapped, turn by turn",alt:"The red thread winding around his legs and ankles",t:`Below the waist the thread keeps going. Around the thigh. Around the knee. Around both ankles.

It doesn't happen at once. It wraps the way habits do, the way years do: one more turn, then another, until the legs can no longer move apart.`},{n:"07",ih:1263,h:"7. It goes on without him",alt:"The thread leaving his foot and running down out of the painting",t:`At the bottom, the thread leaves his foot and keeps going, out of the frame.

It came before him, and it will continue after him. He is not its beginning or its end. He is the part in the middle that carries it for a while.

That is what a bearer is.`},{n:"08",ih:900,h:"8. The weight of voices",alt:"The interactive version of Bearer: the painting flat on one side, crumpled into a ball of paper on the other",t:`Bearer also exists as an interactive work.

The painting sits on a sheet of paper. When you speak into the microphone, the paper crumples, and the louder your voice, the tighter it folds around him. When you fall silent, it slowly opens again.

Every voice leaves a fold. Words, shouts, the things people say to us, all of it presses on the body. And in the quiet, it tries to open back up.

You can try it here: yektapour.com/interactive/bearer`},{yt:"3a-Kip8UlDo",h:"The process",alt:"BEARER, Painting to Interactive | Full Process",t:"The full process of Bearer, from the first strokes of the painting to the interactive piece, all painted by hand."}],sign:"YEKTA."},{slug:"docile-body",title:"Docile Body: The Box and the Way Out",date:"2026-11-25",excerpt:"On a painting about a man who has lived in a box for so long that his body has taken its shape, and what it costs to step outside.",cover:{n:"00",w:1600,h:640,alt:"YEKTA, Docile Body. A man folded inside a cracked glass box, his face melting out"},intro:`Docile Body is a digital painting about a man who has lived inside a box for so long that his body has taken its shape.

Both the box and the way out take a toll on the person.

Still, someone has to step outside for the walls to move.`,sections:[{n:"01",ih:842,h:"1. A body the shape of its box",alt:"YEKTA, Docile Body. A man folded inside a cracked glass box, his face melting out into a mass of flesh",t:`A man is folded into a glass cube. Knees, back, arms, all pressed flat against the walls. There is no room left between him and the box.

"Docile body" is Michel Foucault's phrase for a body that discipline has trained to be useful and obedient. It doesn't need chains. It has learned the shape it is allowed to have.

That is the man in this painting. Nobody is holding him in. He fits.`},{n:"02",ih:1333,h:"2. A box made of glass",alt:"The man's folded back and arms pressed against the glass walls of the box",t:`The box is not iron. It's glass.

He can see out. Everyone can see in. Nothing about it is hidden.

That is what makes it so hard to leave. A wall you can see through doesn't feel like a wall. It feels like the way things are.`},{n:"04",ih:900,h:"3. The first crack",alt:"A star shaped crack spreading across the glass over his shoulder",t:`Pressure doesn't stay inside forever.

Over his shoulder, the glass has started to crack. A single point, and lines running out from it in every direction.

Nobody broke it from outside. The body did, just by being there for too long.`},{n:"03",ih:1200,h:"4. The face goes first",alt:"The man's face pushing out of the box and melting, a centipede crawling at his ear",t:`The first part of him to leave is the face.

It pushes through the corner of the box and starts to come apart: the eyes, the mouth, the cheeks pulling down in long strands.

At his ear, a centipede. Something small and unwelcome that has been living with him in there, so long he no longer notices it.`},{n:"05",ih:900,h:"5. The pane on the floor",alt:"A broken pane of glass lying on the floor, flesh dripping from its edge",t:`A piece of the box lies on the floor, broken off and tilted, flesh dripping from its edge.

The way out exists. It was always one pane away.

But stepping through it is not the clean escape we imagine.`},{n:"06",ih:900,h:"6. Outside, new walls",alt:"Outside the box, the flesh spreads into a mass full of holes, with openings like windows and bars",t:`Outside the box, the body doesn't return to its old shape. It pours out, loose and heavy, into a mass full of holes.

Look closer and the openings start to look like windows. Some of them have bars.

Leaving one shape doesn't mean you are free of shapes. The body carries the box with it, and the way out builds walls of its own.`},{n:"07",ih:900,h:"7. Someone has to step outside",alt:"The melted body pooling on the floor beneath the box, a hand still gripping the edge",t:`So which is worse: staying folded inside, or spilling out?

The painting doesn't choose. Both cost something. The box takes your shape. The way out takes your form.

Still, the walls only move when someone steps outside. Not because it's painless, but because staying still is a cost too, just a quieter one.`},{yt:"G9Nt3ynO31w",h:"The process",alt:"He Lived in a Box for Years | Full Painting Process",t:"The full painting process of Docile Body, from the first lines to the last strokes, all painted by hand."}],sign:"YEKTA."},{slug:"the-business-nobody-teaches-artists",title:"The Business Nobody Teaches Artists.",date:"2026-11-25",excerpt:"Protect the work. Then build around it. An essay by YEKTA.",cover:{n:"00",w:1600,h:640,alt:"The business nobody teaches artists. Protect the work. Then build around it. An essay by YEKTA"},intro:`Art schools teach you how to draw, paint, sculpt, compose.

Almost none of them teach you the other half: how to protect what you make, how to price it, who to work with, and when to say no.

So most artists learn it the hard way. Usually after a contract they didn't read, a deal that took more than it gave, or a moment of hype they weren't ready for.

Here's the business side of art, the part nobody hands you with the diploma.`,sections:[{n:"01",ih:640,h:"1. Inspiration has to find you working",alt:"A small framed drawing on a table, with a red line rising out of it",t:`Most creatives wait for inspiration.

The ones who last treat the studio like a job. They show up every day, project or no project, and make things.

Inspiration is real. But it doesn't knock on the door of an empty studio.

A drawing that takes thirty minutes took thirty years of showing up to be possible in thirty minutes.

That isn't talent. It's drive, repeated until it looks effortless.`},{n:"02",ih:640,h:"2. Don't peak too early",alt:"A sharp grey spike next to a slow red curve that keeps rising",t:`Every artist dreams of the big moment: the sold out show, the viral post, the sudden demand.

But reaching the top too fast is dangerous. Prices blow up, expectations explode, and it's very hard to hold that level for decades.

A career is not a launch. It's a long climb.

Slow, steady growth is less exciting, and far more durable.`},{n:"03",ih:640,h:"3. The opportunity you turn down",alt:"A door left closed, crossed by a red line",t:`Sometimes the most important decision is a no.

A big platform, a big name, a big offer. And a quiet sense that it's too soon, or that they want to use your moment rather than build your career.

Turning that down hurts. It feels like you're closing the only door that ever opened.

But scarcity and timing protect your work. The right door usually opens again, later, on better terms.`},{n:"04",ih:640,h:"4. One of ones and editions",alt:"One large framed work beside a row of small editions",t:`Not everyone who loves your work can afford a unique piece. That doesn't mean they shouldn't be able to own something.

Editions, prints, smaller works, limited drops: they let more people live with your work without flooding the market with your originals.

Many artists don't buy expensive originals themselves. They trade with other artists and collect editions they can actually afford.

Build a range. Keep the unique works rare. Make the editions honest, limited and worth keeping.

And if you announce a limited number, keep that promise. Trust is part of what people are collecting.`},{n:"05",ih:640,h:"5. Prices can rise. They can't fall.",alt:"A staircase climbing upward to a red arrow",t:`This is the hardest psychological rule in art.

Once you've sold at a price, going lower damages everyone who bought before.

So price with patience. Below what the hype might allow, rather than above what the market can hold.

Also: you don't have to sell everything you make. Keeping work for yourself is part of controlling supply, and part of staying an artist rather than a factory.`},{n:"06",ih:640,h:"6. Never give away ownership of your ideas",alt:"A framed work beside a red padlock",t:`This is the one most artists learn too late.

Many contracts include a quiet clause called work for hire. It means: they pay you once, and they own what you created. Forever.

For a designer making a product inside someone else's world, that can be fine.

For an artist, it's a trap. When you put your own visual language into a project, giving away the rights means losing part of yourself. And later, when you want to use that same language elsewhere, someone else may own it.

Read every contract. Look for that clause. Be willing to walk away from a deal that asks for it.`},{n:"07",ih:640,h:"7. License it. Don't sell it.",alt:"A work travelling out to a partner along one arc and returning along a red dotted arc",t:`There's a better structure: a license.

The partner gets the right to use your work for a defined time, in defined products, in a defined place. When it ends, everything returns to you.

The work stays yours. The collaboration still happens. And if it performs well, you hold the leverage when it's time to renew.

They're not buying your work. They're buying permission to stand next to it for a while.`},{n:"08",ih:640,h:"8. Collaborate to create value, not to collect a check",alt:"Two overlapping circles with the shared area in red",t:`Too many collaborations are treated as a quick payout. Show up, take the money, disappear.

That works once.

The collaborations that open the next ten doors are the ones where the partner walks away astonished by what you built together.

Ask early: what does success look like for you? Then exceed it.

And choose collaborations by people, not by logos. The right person inside a company, someone who truly sees your vision, matters more than the size of the brand.`},{n:"09",ih:640,h:"9. Archive everything",alt:"A stack of record cards, the top one marked in red",t:`Every piece you make deserves a record: when it was made, how, with what, where it was shown, where it went.

It feels like admin. It's actually storytelling.

Years later, when someone wants to write about your work, show a retrospective, or understand how you got here, that archive becomes the story.

An artist without an archive is an artist whose history can't be told properly.`},{n:"10",ih:640,h:"10. Your style is all you have",alt:"Ten small frames, each carrying the same red line",t:`In school, you learn by imitation. That's normal.

But at some point, through trial and error, something has to become unmistakably yours: a material, a visual language, an idea that runs through everything.

That identity is what lets you move across mediums without disappearing.

If someone can see a hundred works and instantly pick yours, you have something no contract can buy.

And good art doesn't answer questions. It asks them.`},{n:"11",ih:640,h:"11. Value is an agreement",alt:"A red circle radiating light, like gold",t:`An artist is a kind of alchemist. A sheet of paper and a pencil become something worth far more than the materials.

So what is a work actually worth? The same as gold: whatever people agree it's worth.

This matters even more for digital artists, whose work has no physical material at all.

The value was never in the pixels or the paint. It's in the desire, the trust and the story around the work. Build those, and the rest follows.`},{n:"12",ih:640,h:"12. In the age of AI, the hand becomes more valuable",alt:"Rows of identical grey lines beside one loose red line drawn by hand",t:`When machines can generate endless polished images, something interesting happens.

Work made by a human hand, with a human mind behind it, becomes rarer. And rarer things become more valuable.

The imperfections. The hesitations. The decisions only a person would make.

AI can be a useful tool for planning and visualizing. But the original idea, and the hand that brings it to life, are what people will pay attention to.`},{n:"13",ih:640,h:"Don't wait",alt:"A clock face with a small red slice of time",t:`Everyone has a thing they plan to do eventually. A body of work. A project. A collaboration. A studio.

We tell ourselves we have time.

We don't.

The longer you wait, the shorter the future becomes once you finally start.

Whatever it is, a single artwork or a whole career, do it now. Protect it. Then build around it.

Which of these do you wish someone had told you earlier?`}],sign:"YEKTA."},{slug:"checkmeme",ia:"checkmeme",title:"CHECKMEME | The Move: A Painting That Talks Back",date:"2026-11-13",excerpt:"An interactive meme for The Memes by 6529: a game of chess where every piece is a meme, and every piece talks back.",cover:{n:"00",w:1600,h:640,alt:"YEKTA, CHECKMEME: The Move. Detail of the chessboard between the two players"},intro:"At first glance, it is a simple game of chess. A man in a suit on one side, a figure in a hoodie on the other, and a board full of pieces between them. Look a little longer and the table stops being a table. It is a battlefield of ideologies. CHECKMEME: The Move is my submission to The Memes by 6529, and it is not only a painting. It is an interactive meme: a painting you can play.",sections:[{n:"01",ih:1412,alt:"YEKTA, CHECKMEME: The Move. A man in a suit and a figure in a hoodie over a chessboard full of meme pieces"},{n:"02",ih:900,alt:"The 1837 painting Satan Playing Chess with Man, for His Soul",t:'The idea is older than the internet. In 1837 a painting circulated under the name "Satan Playing Chess with Man, for His Soul." Two players, one board, and everything at stake. That image stayed with me. The game it describes never ended; only the players changed.'},{n:"03",ih:900,alt:"Same game. New players. The CHECKMEME board",t:"Same game. New players. In CHECKMEME the board is still there, the stakes are still there, but the pieces have changed sides of history."},{n:"04",ih:900,alt:"The man in the suit with his gold watch, facing the figure in the hoodie",t:"On one side sits the old system: a formal suit, an expensive gold watch, an emblem of financial power and entrenched government. His pieces are uniform, black and identical, like riot police or sanitized politicians stripped of individuality. On the other side sits a figure in a hoodie: a symbol of the new generation, of programmers and digital native activists. His pieces are not conventional figures but memes and internet born characters: Pepe, Doge, Wojak, Grumpy Cat, Arthur's Fist. Power is no longer held only by those in suits."},{n:"05",ih:900,alt:"Portraits of dictators pinned to the brick wall behind the board",t:"This piece is personal. As someone who has felt the heavy shadow of war and dictatorship, it reflects my deepest wish: a transition from physical warfare to strategic battles. History has shown us that focusing power on a single individual often turns people into cogs in a killing machine. I believe true power no longer lies in destruction, but in thought and expression."},{n:"06",ih:900,alt:"The man in the suit pulling his hand back after moving a black riot police piece",t:"Black made the move. It's White's turn. If you look closely, the man in the suit has just played and is pulling his hand back. The traditional powers have already made their moves and played their games with the people. The painting captures that exact moment of transition. It says: enough is enough. The board is left to us. It is our turn to move."},{n:"07",ih:900,alt:"White meme pieces: Pepe as a king, Wojak, and Arthur's Fist",t:"Every piece is a meme. Each one keeps the core identity of the original, the frog, the dog, the fist, the cat, while adapting to a new role on the board. The diversity of characters and their emotions makes the piece a source for new memes, not just a picture of old ones."},{n:"08",ih:900,alt:"Black pieces talking back in speech bubbles when tapped",t:"That is why the piece is interactive. Tap anything and it reacts. Every piece talks back. Black always opens; White always gets the last word. The posters on the wall respond, the sign on the wall moves, the light follows your own time of day, and the gold watch keeps your time. A meme was never meant to sit still."},{n:"09",ih:900,alt:"The Doge piece, from pencil sketch to finished figure",t:"Every piece was drawn by hand before it was painted. From pencil sketch to finished figure, each character was designed to read clearly at a glance and still reward a closer look."},{n:"10",ih:900,alt:"Close up of the King of Kekistan and the brushstrokes around it",t:"And you can look closer. The whole painting lives inside the piece at full resolution. Zoom in on the King of Kekistan, the riot visors, the brushstrokes on the wall. Every detail is there."},{n:"11",ih:900,alt:"The anon in the hoodie, hand on his chin, beside the posters on the wall",t:"Some things are hidden. Some only appear at the right moment. I won't tell you what they are or where to look. The anon in the hoodie has not said a word yet. Maybe he is waiting for you."},{n:"12",ih:2e3,alt:"A Freedom to Transact chess piece painted on a brick wall in the street",t:"The ideas in this painting don't belong only on a screen. Freedom to transact has already left the canvas and gone onto the streets."},{n:"13",ih:900,alt:"Find the secrets. CHECKMEME: The Move by Yekta",t:`CHECKMEME: The Move is a single self contained file, built to last on chain, and it works on desktop and mobile. Open it, turn the sound on, and tap the board. Then find the secrets.

Your move.

yektapour.com/interactive/checkmeme`}],sign:"YEKTA"},{slug:"the-breakthrough-you-already-erased",title:"The Breakthrough You Already Erased.",date:"2026-11-09",excerpt:"On accidents, expectations, and what we refuse to see. An essay by YEKTA.",cover:{n:"00",w:1600,h:640,alt:"The breakthrough you already erased. On accidents, expectations, and what we refuse to see. An essay by YEKTA"},intro:`In 1908, a physicist named Heike Kamerlingh Onnes did something nobody had ever done. He turned helium into a liquid, just a few degrees above absolute zero.

Over the following years, that liquid kept doing something impossible, right in front of him.

He saw it. He wrote it down. And he decided it was an error.

For the rest of his life, he never understood what he was looking at.

I think about this story every time I'm about to erase something in a painting.`,sections:[{n:"01",ih:640,h:"1. The liquid that went quiet",alt:"Two glasses: one full of bubbles, one perfectly still under a red surface line",t:`Liquid helium boils constantly. Bubbles everywhere.

But when Onnes cooled it a little further, past about 2.17 degrees above absolute zero, the boiling suddenly stopped. The surface went perfectly still, like a mirror.

He noticed. He even wrote it in his notes.

Then he guessed at an ordinary explanation, and moved on.

He was looking at a completely new state of matter. He just didn't have a box to put it in.`},{n:"02",ih:640,h:"2. The points that didn't fit",alt:"A chart of points falling along a line, with three red points jumping off it",t:`The clues kept coming. When his lab measured how the liquid absorbed heat, the numbers suddenly shot up at that same strange temperature.

The data didn't fit the formula they expected.

So they called those points irregular. They wrote that they felt justified in disregarding them. And they published only the part that fit the line.

Decades later, others went back and realized: the irregular points were the discovery.

It took until 1938 for anyone to name what was happening: superfluidity, a liquid that flows with no friction at all.`},{n:"03",ih:640,h:"3. He wasn't stupid",alt:"Three solid grey circles and one empty red dotted circle",t:`It's tempting to laugh at him. But Onnes was a genius.

He had extraordinary skill. Enormous work ethic. Real luck. He even discovered superconductivity and won a Nobel Prize.

Talent, effort, luck: he had all three.

What he was missing wasn't intelligence. It was permission to see something that didn't match what he already believed.`},{n:"04",ih:640,h:"4. You see what you expect",alt:"A smooth curve with one red bump the eye wants to flatten",t:`We like to think we believe things because we see them.

More often, it's the other way around. We see things because we already believe them.

Every painter knows this. Your eye corrects what it expects. You paint the shadow you think should be there, not the one that is. You draw the hand you know, not the hand in front of you.

The hardest thing in art isn't drawing what you see. It's seeing what you didn't expect.`},{n:"05",ih:640,h:"5. The accident on the canvas",alt:"A canvas with a planned grey stroke and an unplanned red drip running down",t:`A stroke goes somewhere you didn't plan. A color lands wrong. A texture appears that you didn't design. Something drips.

Our first reaction is almost always the same as Onnes's: that's an error.

Sometimes it is.

But sometimes it's the most alive thing in the whole painting, and the only part you didn't force.`},{n:"06",ih:640,h:"6. Undo is the most dangerous button",alt:"An undo arrow sweeping away a red dotted stroke",t:`As a digital painter, I have a power traditional painters never had: I can erase any accident instantly.

One keystroke, and it's gone. No trace. No second look.

That's convenient. It's also dangerous.

The faster you can erase, the less you have to look at what happened.

Before hitting undo, it's worth stopping for a few seconds to ask: is this a mistake, or just something I didn't plan?`},{n:"07",ih:640,h:"7. When your style becomes a formula",alt:"A neat grid of identical squares, with one red shape left outside",t:`Onnes had a formula, and anything that didn't fit it became noise.

Artists build formulas too. A style. A palette. A way of finishing a piece.

A style is valuable. But if you're not careful, it becomes a filter that throws away everything new before you even notice it.

The moment anything that doesn't look like “your work” feels like a mistake, your style has stopped growing.`},{n:"08",ih:640,h:"8. It climbs over the walls",alt:"A cup with a red film climbing over its rim and dripping out",t:`One of the strangest things superfluid helium does: put it in a cup, and a thin film climbs up the inside wall, over the rim, and drips out the bottom. The cup empties itself.

Onnes saw the levels evening out between containers and called it distillation. If he had simply lifted the cup and watched, he might have seen it climbing.

Good ideas behave a little like that. They don't stay in the container you built for them.

Sometimes the breakthrough isn't inside the plan. It's the thing quietly leaking out of it.`},{n:"09",ih:640,h:"9. Look at your work like a stranger",alt:"The same curve in two frames, flipped, with a red point appearing in the second",t:`The only way to catch what you're missing is to break your own expectations on purpose.

Flip the canvas horizontally. Turn it upside down. Look at it in grayscale. Walk away for a week and come back.

Suddenly, the painting stops being what you meant and becomes what it actually is.

That's when the irregular points start showing up.`},{n:"10",ih:640,h:"10. Keep the accidents",alt:"A folder holding small red strokes",t:`Try saving accidents instead of erasing them. A separate layer. A separate file. A folder of things that went wrong in interesting ways.

Most of them stay there.

But every so often, one becomes the start of something I never would have planned.

An accident you saved can still become a discovery. An accident you erased can't.`},{n:"11",ih:640,h:"What are you missing right now?",alt:"Faint circles around a single red point",t:`Onnes made superfluid helium for eighteen years. He looked at it, measured it, wrote about it.

He never knew what it was.

So the question isn't how he missed it. The question is: what are we missing right now?

In your work. In your process. In the thing that keeps happening that you keep calling a mistake.

Maybe the next breakthrough doesn't need more talent or more effort. Maybe it just needs you to stop erasing it.

What have you been calling a mistake that might be the point?`}],sign:"YEKTA."},{slug:"every-painting-is-a-self-portrait",title:"Every Painting Is a Self Portrait.",date:"2026-11-09",excerpt:"Even the ones without your face in them. An essay by YEKTA.",cover:{n:"00",w:1600,h:640,alt:"Every painting is a self portrait. Even the ones without your face in them. An essay by YEKTA"},intro:`People sometimes look at one of my paintings and ask: Is that you?

The man leaning against the wall. The figure with branches growing from her head. The one pushing a cube into a hole that will never fit.

The honest answer is no.

And also, completely, yes.`,sections:[{n:"01",ih:900,h:"1. No face, still a portrait",alt:"A frame holding a simple head and shoulders outline, with a red question mark beside it",t:`I almost never paint my own face.

But I've come to believe it doesn't matter. Every painting is a self portrait, whether the artist appears in it or not.

Not because of who is in the picture, but because of who decided everything about it.`},{n:"02",ih:900,h:"2. Every choice is a fingerprint",alt:"Concentric arcs like a fingerprint, one of them red",t:`Which subject. Which colors. Where the light falls. What's sharp and what's lost in shadow. What stays in the frame and what gets cut.

None of those decisions are neutral.

Each one comes from somewhere inside you: your history, your fears, your taste, what you can't stop thinking about.

Put enough of those decisions together, and you've drawn a map of a person. Even if that person never appears.`},{n:"03",ih:900,h:"3. You paint what you notice",alt:"A field of small dots with three of them circled in red",t:`The world offers everyone the same thousands of things.

An artist only paints a few of them.

What you notice, what stops you, what you return to, says more about you than any face could.

A self portrait isn't a picture of what you look like. It's a picture of what you look at.`},{n:"04",ih:900,h:"4. The wall that keeps coming back",alt:"A small cube facing a wall with a red triangular hole, more walls behind it",t:`In Futility, a figure pushes a cube against a triangular hole in a wall. The wall cracks and falls. An identical wall appears behind it. The cube never fits. Forever.

I didn't set out to paint myself.

But I know that feeling. Pushing at something that doesn't give. Breaking through one wall only to meet the next.

Most people who stop in front of it know that feeling too. That's the strange thing: the more personal a painting is, the more people find themselves in it.`},{n:"05",ih:900,h:"5. The fear behind the flesh",alt:"YEKTA, Drained Flesh, detail: the exhausted man leaning against the wall, the red thread across his body",t:`In Drained Flesh, a heavy, exhausted man leans against a wall beside smooth, empty mannequins.

It's a painting about how a human being can slowly become something unrecognizable.

You don't paint a fear like that from the outside.

Somewhere, it's a question I ask about myself. About all of us. How much of us is still here.`},{n:"06",ih:900,h:"6. The parts of you that you'd rather not show",alt:"YEKTA, Drained Flesh, detail: a smooth mannequin against the wall",t:`Not every self portrait is flattering.

Some paintings carry the parts of you that you would never put on a profile: doubt, exhaustion, the darker corners of being human.

That's exactly why they matter.

A painting can say what you can't say out loud, and still let you hide behind the brush.`},{n:"07",ih:900,h:"7. And the parts that hope",alt:"YEKTA, Ameretat, detail: the face turned upward behind a pale mask, branches growing from the head",t:`In Ameretat, after a forest fire, a figure turns her hair into branches so the birds can build nests again.

That painting is a self portrait too. Just of a different side.

The side that believes in rebuilding. The side that wants to protect something fragile.

You're not one person in your work. You're all of them, one painting at a time.`},{n:"08",ih:900,h:"8. Over time, the portrait gets clearer",alt:"YEKTA, Ameretat, detail: birds in a nest among the dry branches",t:`One painting shows a fragment of you.

Ten paintings show a pattern.

A whole body of work starts to show a face, one the artist often recognizes last.

Looking back at my own work, I see things I never planned: bodies under pressure, transformation, endless effort, small acts of protection.`},{n:"09",ih:900,h:"9. Your obsessions give you away",alt:"YEKTA, Drained Flesh, detail: the red thread running from an unwinding roll across the floor",t:`Some things keep returning, without being invited.

For me, a red thread. It runs through my paintings, through my website, through work that has nothing else in common.

I could explain it. But part of me thinks it explains me better than I could.

The symbols you can't stop using are the closest thing you have to a signature.`},{n:"10",ih:900,h:"10. You can't paint someone else's life",alt:"Four frames, each holding the same red curve",t:`Some artists try to avoid all this. They follow trends, copy styles, paint whatever performs.

But even that is a self portrait. It shows what they're afraid of: being seen.

You can't escape being in your work. You can only decide whether it's the real you, or a version you're hiding behind.`},{n:"11",ih:900,h:"11. The mask always slips",alt:"An outlined mask with one red point in its eye",t:`Every artist wears a mask sometimes. A style. A safe subject. A clever surface.

But look long enough at any body of work, and the mask slips.

The choices give it away. The hesitations. The places where the brush was sure, and the places where it wasn't.

The work always knows more about the artist than the artist is willing to say.`},{n:"12",ih:900,h:"12. It's the viewer's portrait too",alt:"Two profiles facing a frame with a red point at its center",t:`Here's the part I love most.

When someone stands in front of a painting, they don't just see the artist. They see themselves.

The man against the wall becomes their exhaustion. The wall that never ends becomes their struggle.

A painting is a mirror with two sides. One faces the artist. The other faces whoever is looking.`},{n:"13",ih:900,h:"So make it honest",alt:"A frame with a single red line inside",t:`If every painting is going to be a self portrait anyway, there's only one real choice left:

Make it a true one.

Not the version of you that performs well. Not the one you think people want.

The one that's actually there, with all its fear, hope, contradiction and stubbornness.

That's the only self portrait worth hanging.

Where do you see yourself in work you didn't mean to make about you?`}],sign:"YEKTA."},{slug:"ameretat",title:"Ameretat: She Turned the Ashes into a Home for the Birds",date:"2026-11-08",excerpt:"On a painting about rebuilding while the ground is still hot, and what immortality really means.",cover:{n:"00",w:1600,h:640,alt:"YEKTA, Ameretat. She turned the ashes into a home for the birds"},intro:`After a forest fire, the birds come back to a world without branches.

No trees. No nests. Only ash, still warm, and sparks drifting in the dark.

Ameretat is a painting about what happens next.

About someone who looks at what's left, and decides to build a home out of it anyway.`,sections:[{n:"01",ih:900,h:"1. The painting",alt:"YEKTA, Ameretat. A figure with her head tilted back, a long mass of dry branches with nests and birds stretching from her head across the canvas",t:`A figure stands on the right, head tilted back, eyes closed.

From her head, instead of hair, a long mass of dry branches stretches across the whole canvas, like smoke caught by the wind.

Inside it: nests, birds, pine cones, and a snake winding through the tangle.

Below, the ground still glows red. Embers float upward into a heavy, bruised sky.`},{n:"02",ih:900,h:"2. The name",alt:"Her face turned upward behind a pale mask, the branches growing from her head",t:`Ameretat is an ancient Zoroastrian name. It means immortality, and it carries the idea of restoration and perseverance.

Ameretat is the guardian of plants. She revives them and tries to keep them from withering. She is also the protector of animals.

I didn't want to paint immortality as something untouchable or divine.

I wanted to paint it as stubbornness. As the refusal to let life end where the fire stopped.`},{n:"03",ih:900,h:"3. After the fire",alt:"Birds in a nest among the dry branches",t:`Here's the story behind the image.

After the forest fire, the birds had no nests left.

So she dried her hair with the ashes left behind, and turned it into branches. And in those branches, she built nests, so that flight and freedom could survive.

She didn't put the forest back. She became the forest.`},{n:"04",ih:900,h:"4. The birds",alt:"A bird in flight on the far left, beside a nest at the end of the branches",t:`In my work, birds always stand for freedom and peace.

Here, they're the reason for everything. Every branch, every nest exists so that something can still fly.

One bird is already in the air on the far left, leaving the shelter, or arriving at it. I like that you can't tell which.

Protecting freedom sometimes means carrying its weight on your own head.`},{n:"05",ih:900,h:"5. The snake",alt:"A snake winding through the branches and pine cones",t:`A snake moves through the branches and wraps around her neck.

The snake stands for strength, and it also marks the negative events, the damage, the threat that never fully leaves.

It lives inside the same shelter as the birds. It even touches the one holding it all together.

Restoration doesn't happen in a world without danger. It happens right next to it.`},{n:"06",ih:900,h:"6. The fire isn't over",alt:"Red sparks rising from the burning ground into the branches",t:`The bottom of the painting still burns.

Red sparks rise through the whole scene, even between the nests.

That was important to me. This isn't a painting about after the disaster, when everything is safe again.

It's about rebuilding while the ground is still hot.`},{n:"07",ih:900,h:"7. Why a woman",alt:"The branches, nests and the snake above the glowing ground",t:`I chose a female character to carry the idea of support.

Someone who holds, protects and makes room for others to live, even when there is very little left to give.

Her body is calm. Her face is turned upward. There's no struggle in her posture.

Just the quiet decision to become a home.`},{n:"08",ih:900,h:"8. A one by three canvas",alt:"The full painting in its wide one by three format",t:`The painting is wide: a 1:3 ratio.

I chose that format to give the scene grandeur, and a sense of balance between the figure and the enormous structure growing out of her.

The eye travels a long way from the bird on the left to the face on the right. That distance is part of the story.

And yes, it also fits perfectly as an X banner.`},{n:"09",ih:900,h:"9. Sketch, sculpt, paint",alt:"Three stages side by side: the sketch, the grey 3D sculpt and the final painting",t:`The piece is fully digital, built in three stages.

Sketch: loose lines to find the idea and the overall form.

Sculpt: the figure, the branches and the mask built in 3D, so the light and volume would feel real.

Paint: everything painted over by hand, layer by layer, until the surface felt like oil on canvas.

The whole process took about two weeks.`},{n:"10",ih:900,h:"10. Where it started",alt:"The first sketch: loose lines of the head tilted back and the mask",t:`It began like this. A few rough lines.

At this stage, the branches are just scribbles and the mask is just an outline. But the gesture is already there: the head tilted back, the face turned toward the sky.

If the sketch doesn't carry the feeling, nothing added later will save it.`},{n:"11",ih:900,h:"11. Giving it weight",alt:"The grey 3D sculpt of the figure, the branches and the mask",t:`Sculpting in 3D let me test light, depth and the tangle of branches before a single color was chosen.

Without color, the form has nowhere to hide. Either the structure works, or it doesn't.

Then the painting began, and the cold grey forms slowly turned into skin, wood and smoke.`},{n:"12",ih:900,h:"12. Where it lives now",alt:"Ameretat as the banner of an X profile",t:`Ameretat was made in a format that belongs on a profile, and today it hangs exactly there, as the banner of @LingamHero on X.

There's something I love about that.

A painting about building a home for others, now quietly at the top of someone else's home online.

A shelter, still doing its job.`},{n:"13",ih:900,h:"Immortality, the way I see it",alt:"A detail of the figure, the mask and the branches",t:`We usually imagine immortality as never ending.

I think the more human version is different. It's the ability to start again after the fire. To take what's left, even if it's only ash, and build something that lets life continue.

That's what Ameretat means to me.

Not a world that never burns. Someone who keeps building nests in it.

What would you build out of the ashes?`}],sign:"YEKTA."},{slug:"drained-flesh",title:"Drained Flesh: A Metamorphosis That Goes the Other Way",date:"2026-11-03",excerpt:"On a painting about how a human being can slowly become something unrecognizable, and nobody can say exactly when it happened.",cover:{n:"00",w:1600,h:640,alt:"YEKTA, Drained Flesh. A metamorphosis that goes the other way"},intro:`Drained Flesh is a digital painting I made for a collection built around one word: metamorphosis.

Most of us hear that word and picture something hopeful. A caterpillar. A cocoon. Wings.

I wanted to look in the other direction.

What if a human being could slowly transform into something unrecognizable, and nobody could say exactly when it happened?`,sections:[{n:"01",ih:900,h:"1. A metamorphosis that goes the other way",alt:"YEKTA, Drained Flesh. A heavy man leaning on a wall beside mannequins and fragments, all tied by a red thread",t:`My interpretation of metamorphosis is about how a human being can slowly become something unrecognizable.

Not a sudden monster. A gradual drift, where the line between human and something else gets harder and harder to locate.

I'm interested in the strange and disturbing side of that change.

For me, it's a way to explore the darker parts of being human, the parts we usually prefer not to look at for too long.`},{n:"02",ih:900,h:"2. The man",alt:"The man's face, eyes closed, head dropped, his arms wrapped around his own body",t:`On the left, a heavy figure leans against the wall. Eyes closed. Head dropped. Arms wrapped around his own body as if he's holding himself together.

He isn't fighting anymore. He's enduring.

This is the only fully human presence in the painting, and he already looks emptied out.`},{n:"03",ih:900,h:"3. Flesh as paint",alt:"Close up of the heavy, raw strokes of his arms and belly, crossed by the red thread",t:`I painted him with heavy, raw strokes. Thick, uneven, almost sculpted.

The skin carries colors that don't belong to healthy skin: pinks, greens, bruised purples, dull yellows.

I wanted the flesh to feel alive and exhausted at the same time. Too much body, and not enough person left inside it.`},{n:"04",ih:900,h:"4. Paint that refuses to be smooth",alt:"Close up of the knees: thick, restless strokes in pink, green and purple",t:`Up close, the surface of the figure is restless. The strokes don't settle into clean anatomy.

That was deliberate. A smooth, polished body would have told the wrong story.

The roughness is where the life still is. It's the evidence that this is still flesh, still breathing, even if not for much longer.`},{n:"05",ih:900,h:"5. The mannequins",alt:"A smooth, calm mannequin against the wall",t:`Beside him stand the opposite: mannequins.

Smooth. Idealized. Perfectly calm. A human shape without a human inside it.

Their surfaces are painted with control, almost polished, the exact opposite of the man's restless skin.

They look more “perfect” than he does. And far less alive.`},{n:"06",ih:900,h:"6. Falling apart, piece by piece",alt:"A mannequin head resting on a block beside a detached leg",t:`The further you move along the wall, the less of a body remains.

A full figure. Then a detached leg. Then a head resting on a block.

Read from left to right, the painting becomes a sequence: flesh, then form, then fragments.

Somewhere in that sequence, the human disappears. I can't tell you exactly where. That uncertainty is the point.`},{n:"07",ih:900,h:"7. The red thread",alt:"The red thread spilling across the floor from an unwinding roll",t:`A red thread runs through everything. It wraps around the man, crosses into the mannequins, loops through the fragments, and spills across the floor.

The red thread runs through much of my work. Here, it ties every stage of the transformation together, as if they were one body at different moments.

And at the bottom of the frame, a roll unwinding on the floor, ordinary, used, discarded.

I'd rather not explain every symbol. Some of them work better as questions.`},{n:"08",ih:900,h:"8. From line to body",alt:"Two process stages: the mannequins as loose lines, then slowly gaining form",t:`The process mirrored the idea.

I painted the man first, fully, in heavy color. For a long time, the mannequins next to him existed only as loose lines on the wall.

Watching them slowly gain weight, surface and shadow felt strange: the opposite of the story the painting tells. In the process, the empty shapes were becoming more solid, while the flesh was what the painting was draining.

Every stroke on the canvas is hand painted, layer by layer.`},{n:"09",ih:900,h:"9. The in between state",alt:"The finished man beside mannequins that are still only sketches",t:`There was a moment in the process that I keep thinking about.

The man finished. The mannequins still just sketches.

In that state, the painting looked like the transformation itself: one fully human figure, and beside him, outlines of what he could become.

Sometimes an unfinished stage tells you what the finished work is really about.`},{n:"10",ih:900,h:"10. Butterflies over a dark metamorphosis",alt:"The painting darkened, with line drawn butterflies over it, one in red",t:`In the collection, the piece became a collaboration with Robin, who added procedural butterflies on top of the painting.

That contrast fascinates me. The butterfly is the most familiar symbol of metamorphosis: beautiful, hopeful, light.

Placed over a painting where the transformation goes the darker way, it becomes something else entirely.

In Robin's words:

“Yekta's piece was immediately confronting; at first I had no idea what the procedural butterflies should do over top of it. After discussing his ideas behind it, we reached a piece which I feel is truly unique in the collection. Thanks to Yekta for being a marvelous collaborator.”

Thank you, Robin. Finding the right way for those two worlds to meet was the best part of this work.`},{n:"11",ih:900,h:"Becoming unrecognizable",alt:"The mannequin and the head on its block, the red thread running between them",t:`We tend to imagine transformation as something that happens to us all at once.

I think the more frightening version is slower. A little less flesh. A little more surface. A little more like the mannequin, every year.

Drained Flesh doesn't answer where the line is.

It just asks you to stand in front of that wall long enough to wonder which side of it you're on.

What do you see happening along that red thread?`}],video:{src:"loop.mp4",poster:"poster.webp",w:1500,h:952,alt:"YEKTA, Drained Flesh, with Robin's procedural butterflies moving over the painting"},sign:"YEKTA."},{slug:"you-become-what-you-look-at",title:"You Become What You Look At.",date:"2026-11-01",excerpt:"Why an artist's level rises and falls with what they let in. An essay by YEKTA.",cover:{n:"00",w:1600,h:640,alt:"You become what you look at. An essay by YEKTA"},intro:`Every artist is a filter.

Everything you see, read, hear and live goes in. Something comes out on the canvas.

We spend a lot of time talking about the output: technique, style, consistency, posting.

We talk far less about the input.

But the quality of what comes out of you can never rise much higher than the quality of what you let in.`,sections:[{n:"01",ih:640,h:"1. What goes in comes out",alt:"Many lines entering a filter and leaving as one red line",t:`Nothing in your work comes from nowhere.

The colors you reach for, the compositions that feel right, the ideas that excite you, all of it is built from what you've absorbed over years.

Feed your eyes great work, and your hand slowly learns what great feels like.

Feed them noise, and that's what your hand learns too.

You don't just make art. You digest the world, and the art is what's left.`},{n:"02",ih:640,h:"2. Taste is built, layer by layer",alt:"Stacked layers rising to a red line on top",t:`Taste isn't a gift some people are born with.

It's a sediment. Every good painting you study, every great film, every well made thing leaves a thin layer behind.

Over years, those layers become the ground you stand on when you judge your own work.

That's why your taste usually runs ahead of your skill. It's been fed longer.

If you want better taste, there's no shortcut. You have to look at better things, for longer.`},{n:"03",ih:640,h:"3. The feed is a diet",alt:"A phone full of identical squares beside one red square",t:`Most of what we see now is chosen for us.

An algorithm doesn't care whether something is great. It cares whether you'll keep scrolling.

So the feed drifts toward the average. The familiar. The same trend in a hundred slightly different versions.

Hours of that every day doesn't feel like anything. But it quietly sets your idea of what “normal” looks like.

You wouldn't eat whatever was thrown at you all day. Don't let your eyes do it either.`},{n:"04",ih:640,h:"4. Look at great work, and look slowly",alt:"A red point standing a long time before a painting",t:`Scrolling past a masterpiece in half a second isn't seeing it.

Stand in front of a great painting long enough and it starts to show you things. How the light is built. Why that edge is soft and that one is hard. Where the painter hesitated, and where they were sure.

As an art director, I learned that the difference between good and great usually lives in details most people never notice.

The only way to start noticing them is to give great work more time than feels necessary.`},{n:"05",ih:640,h:"5. Look outside your own field",alt:"An arch, a wave and a note flowing into a canvas with a red point",t:`If you only look at paintings, you'll eventually paint like everyone else who only looks at paintings.

Architecture can teach you structure. Music can teach you rhythm and silence. Film can teach you timing. Nature can teach you everything.

The most surprising ideas usually come from places your field isn't looking.

Bring something into your work that didn't come from your work.`},{n:"06",ih:640,h:"6. Read. Your concepts depend on it.",alt:"An open book with a red thread rising from it",t:`For a conceptual artist, images aren't enough.

The ideas behind the work come from somewhere. Philosophy. Literature. History. Science. A single sentence in a book can become a whole series.

Shallow reading leads to shallow concepts. Thin ideas with a beautiful surface.

A painting can only be as deep as the thinking behind it.`},{n:"07",ih:640,h:"7. The people around you set your level",alt:"A red point lifted by three larger circles",t:`This goes beyond what you look at. It's also who you spend time with.

Be around people who are better than you. People who think more deeply, work harder, see further.

It's uncomfortable at first. You feel behind. That feeling is exactly the point.

Their standards slowly become your standards.

And the reverse is just as true. Spend your days with people who settle for little, and little starts to feel like enough.`},{n:"08",ih:640,h:"8. The shallow leaks into the hand",alt:"Scattered marks falling into a frame",t:`Here's the part nobody likes to hear.

Low quality input doesn't just waste time. It changes you.

Endless recycled trends, cheap outrage, content made to be consumed in three seconds: it lowers your sense of what's worth making.

You start chasing quick reactions instead of lasting images. Your eye gets lazy. Your ideas get thinner.

You don't notice it happening. You only notice, months later, that your work feels emptier and you're not sure why.`},{n:"09",ih:640,h:"9. What you pin becomes what you make",alt:"A moodboard grid with one reference marked red",t:`Every art director knows the moodboard.

Before a campaign exists, you collect references. And whatever goes on that board shapes everything that follows.

Pin mediocre references, and you'll get a mediocre campaign, no matter how talented the team is.

Your life is a moodboard too. Everything you look at every day is a reference you didn't know you were collecting.

Choose the references on purpose.`},{n:"10",ih:640,h:"10. Curate the space you work in",alt:"A studio wall with one framed work and a red point",t:`What hangs on your walls, what's on your desk, what's playing while you paint, all of it is input.

You see it a hundred times a day. Some part of you is always absorbing it.

A studio full of clutter and noise trains your eye one way. A space with a few things you deeply admire trains it another.

Design your surroundings as carefully as you'd design a composition.`},{n:"11",ih:640,h:"11. Digest. Don't copy.",alt:"A square passing through a circle and coming out as a red new shape",t:`Exposing yourself to great work doesn't mean imitating it.

The goal isn't to repaint what you admire. It's to let it pass through you and come out changed, mixed with your history, your obsessions, your way of seeing.

If the influence is still recognizable, you haven't digested it yet.

Absorb the lesson, not the surface.`},{n:"12",ih:640,h:"You are the sum of what you let in",alt:"A cloud of points gathered around a red center",t:`Every image you've looked at, every book you've finished, every person you've learned from is somewhere inside your next painting.

So guard the door.

Let in work that makes you uncomfortable with how good it is. People who raise your standards. Ideas that take effort to understand.

Close the door, gently but firmly, on what makes you smaller.

You become what you look at. Look at things worth becoming.

What did you let into your eyes this week?`}],sign:"YEKTA."},{slug:"nobody-is-waiting-for-your-next-painting",title:"Nobody Is Waiting for Your Next Painting.",date:"2026-10-31",excerpt:"On deadlines, and the work that never gets one. An essay by YEKTA.",cover:{n:"00",w:1600,h:640,alt:"Nobody is waiting for your next painting. An essay by YEKTA"},intro:`For about fifteen years, I worked in advertising agencies.

Everything had a deadline. The pitch. The launch. The client meeting at nine tomorrow morning.

Then I started putting more of my life into my own art.

And I discovered something nobody warns you about.

Nobody is waiting for your next painting. No client. No brief. No date on the calendar. Just you, and a canvas that will wait forever if you let it.`,sections:[{n:"01",ih:640,h:"1. In an agency, the calendar does the pushing",alt:"A timeline of ticks, some marked red",t:`Agency life runs on dates.

You can drift for a while, but the presentation is coming whether you're ready or not. Somebody will walk into that room and expect to see work.

That pressure is exhausting. But it's also strangely reliable.

The deadline doesn't care how you feel. It just arrives, and the work arrives with it.`},{n:"02",ih:640,h:"2. Fear is a terrible boss, and a very effective one",alt:"A flat line that shoots up just before a red deadline",t:`Most of us know the pattern.

Weeks of drifting. Then a few days before the date, panic arrives, and suddenly you can work for twelve hours straight.

It's not pretty. It's not healthy. But it gets the thing done.

As long as there's a date, the damage is contained. The pain is short, and the work exists at the end of it.`},{n:"03",ih:640,h:"3. There are two kinds of putting things off",alt:"A framed line beside a red line that drifts on without end",t:`The first kind has a deadline. It's loud, stressful, often funny in hindsight. And it ends.

The second kind has no deadline at all.

No date to trigger the panic. No moment where the fear finally forces you to start.

So it doesn't end. It just quietly spreads, month after month, year after year.

That's the dangerous one. And it's the one artists live with every day.`},{n:"04",ih:640,h:"4. Art begins with an empty room",alt:"A canvas with a red point above a row of empty chairs",t:`When you build something of your own, an art practice, a body of work, a new direction, there's no deadline at first.

Nobody is asking for it yet. Nobody will notice if it doesn't happen this week.

The momentum only comes after you've already done the hard part: made the work, shown it, made more.

The cruel thing is that the stage where you most need a deadline is exactly the stage where nobody gives you one.`},{n:"05",ih:640,h:"5. The quiet kind hurts the most",alt:"A small red point watching from outside a frame",t:`The deadline kind of procrastination is public. Everyone sees the all nighter.

The no deadline kind is private. Nobody sees the painting you didn't start. The series you kept meaning to begin. The idea you've carried for three years.

It doesn't feel like a crisis. It feels like nothing.

The frustration isn't that you failed at your dream. It's that you never really started chasing it, and you ended up watching your own life from the side.`},{n:"06",ih:640,h:"6. Rest that isn't rest",alt:"Tangled lines above an empty bench and a red point",t:`There's a special kind of leisure that procrastinators know well.

You're scrolling, or watching something, or reorganizing a folder that didn't need organizing, while the canvas sits there.

It looks like rest. It isn't.

Real rest is earned and guilt free. This kind is soaked in guilt, dread and a little self disgust.

You lose the work and the rest at the same time.`},{n:"07",ih:640,h:"7. The voice that wants easy, and the one that sees far",alt:"A point between a short grey arrow and a long red one",t:`Inside every one of us there's a part that only cares about right now: easy, comfortable, fun.

And another part that can see the bigger picture: where this work could go in five years, what it could become.

Sometimes they agree. Painting can be the most fun thing in the world.

But often they don't, especially at the start of something hard.

Without a deadline, the voice of right now wins almost every time. Not because it's stronger. Because nothing interrupts it.`},{n:"08",ih:640,h:"8. Build your own deadlines",alt:"Three red flags along a line",t:`If nobody gives you a date, you have to make one, and make it real.

An open call with a submission date. A drop you announce publicly before the piece is finished. A day of the week when something new always goes up.

A deadline you only keep in your head is easy to move. A deadline someone else can see is much harder to ignore.

The agency gave me deadlines for fifteen years. Now I have to be my own agency.`},{n:"09",ih:640,h:"9. Put someone in the room",alt:"A canvas and an eye with a red center",t:`Part of what made agency deadlines work was simple: someone was going to look.

You can recreate that. Share the process while it's happening. Stream a painting session. Tell a friend, a collector, another artist what you'll show them and when.

Not for validation. For witness.

Work that someone is expecting has a way of getting finished.`},{n:"10",ih:640,h:"10. Count the weeks",alt:"A grid of small boxes, one week marked red",t:`Here's a sobering exercise.

Draw one small box for every week of a long life. It fits on a single page. And a good part of that page is already used.

Look at it, and ask honestly: what am I putting off that has no deadline at all?

The painting. The series. The new medium you keep circling. The people you mean to call.

Those things will never send you a reminder. The weeks will just keep going.`},{n:"11",ih:640,h:"So start before anyone asks",alt:"A canvas with a first red mark",t:`Nobody is waiting for your next painting.

That sounds sad. It's actually freedom.

No client to please. No brief to follow. Nobody to tell you when it's due. Which also means nobody will tell you to start.

That part is yours.

Make the first mark today. Not because there's a deadline, but because there isn't one, and there never will be.

What are you putting off that has no deadline at all?`}],sign:"YEKTA."},{slug:"vibe-coding-made-me-a-better-painter",title:"Vibe Coding Made Me a Better Painter.",date:"2026-10-31",excerpt:"I went to make paintings move. I came back seeing them differently. An essay by YEKTA.",cover:{n:"00",w:1600,h:640,alt:"Vibe coding made me a better painter. An essay by YEKTA"},intro:`I'm a painter. Every one of my paintings is made by hand, stroke by stroke.

A while ago I wanted something my paintings couldn't do on their own. I wanted them to move. To loop. To respond when someone touched them.

I'm not a programmer. So I learned to build them through vibe coding, one broken attempt at a time.

I expected it to teach me about code.

I didn't expect it to change the way I paint.`,sections:[{n:"01",ih:640,h:"1. I went in as a painter, not a programmer",alt:"A red tipped brush beside a cursor",t:`I want to be honest about this part.

I don't sit and write code line by line. I describe what I see, test it, break it, ask why it broke, and try again.

The brush is still mine. The idea is still mine. The meaning is still mine.

Vibe coding is just the bridge that lets a still image cross over into time.

And crossing that bridge made me look back at the painting from the other side.`},{n:"02",ih:640,h:"2. A painting stopped being one image",alt:"Five frames of a wall, the crack growing deeper, the last one red",t:`When I made Futility, a figure pushing a cube at a triangular hole in a wall, I couldn't paint it once.

I had to paint the figure twice: at rest, and at the moment of impact. I had to paint the wall five times, each with a deeper crack.

Suddenly the question wasn't what does this moment look like?

It was: what happens just before it, and just after?

Now I ask that even when a painting will never move. Every still image is one frame of something larger. Painting it that way makes it feel alive.`},{n:"03",ih:640,h:"3. Layers became decisions",alt:"Stacked layers, the top one red",t:`Every digital painter works in layers. For years, I used them mostly as a technical convenience.

Interactive work doesn't allow that. Background, figure, wall, debris, each one has to stand on its own, because each one will move on its own.

So I had to decide, clearly, what belongs to what.

That clarity came back into my still paintings. Better separation of planes. Cleaner depth. Fewer muddy areas where things blur together by accident.`},{n:"04",ih:640,h:"4. Painting the before, not just the after",alt:"A quiet frame with small stains beside the same frame with red drips",t:`In Globus Sensation, the wall starts almost clean, with only small stains.

Touch the figure, and blood red screaming faces burst across the wall, drip down, and slowly fade.

To build that, I had to paint the calm version of the room as carefully as the violent one.

I learned that the quiet state isn't empty. It's tension, waiting.

Now I spend more time on what a painting is holding back.`},{n:"05",ih:640,h:"5. Time entered the canvas",alt:"A frame circled by a red loop",t:`A loop changes everything you think about an ending.

In Futility, the wall cracks, falls, the pieces fade on the floor, and an identical wall appears behind it. Forever.

The meaning isn't in any single frame. It's in the repetition.

Once you've built something whose meaning lives in time, you start feeling time inside still images too. The weight of what just happened. The pressure of what's about to.`},{n:"06",ih:640,h:"6. Composing for a hand, not just an eye",alt:"A frame with a red touch point",t:`In a still painting, you guide the eye. In an interactive one, you also have to guide the hand.

Where will someone touch first? What should happen when they do? What will they miss if they don't?

That forced me to think harder about the focal point than any design rule ever did.

If the viewer's finger doesn't know where to go, their eye doesn't either.`},{n:"07",ih:640,h:"7. Seeing an image as a signal",alt:"An image turning into a red sound wave",t:`An Image, Listened To turns a picture into sound. Every feature of the image shapes what you hear.

Building it meant reading images in a way I never had: brightness, contrast, color, density, rhythm, as information that has to sound like something.

A flat, low contrast area sounds dull. A sharp edge sounds like a strike.

I now hear my paintings a little before I see them. Where they're too quiet. Where they're too loud. Where nothing is happening at all.`},{n:"08",ih:640,h:"8. Learning what not to move",alt:"A frame where only one red arrow moves",t:`The first instinct with interactive art is to animate everything.

It always looks cheap.

In Futility, only the wall with the hole falls. Nothing else. I wanted it to feel natural and real, not like a toy.

Deciding what stays still turned out to be as important as deciding what moves.

Same in painting. Not every corner needs detail. Not every area needs to shout. Restraint is what lets the important part speak.`},{n:"09",ih:640,h:"9. Breaking things made me braver",alt:"Broken line pieces leading to a whole red line",t:`Vibe coding is mostly failure. Something doesn't work. You find out why. You try again.

After enough of that, failure stops feeling like a verdict. It's just information.

That changed how I treat a painting that isn't working.

I used to protect a piece once it was halfway good. Now I'm more willing to break it, repaint a whole area, try the risky version. Nothing is so precious it can't be rebuilt.`},{n:"10",ih:640,h:"A new tool, a new pair of eyes",alt:"A row of faint frames, one chosen with a red point",t:`I went looking for a way to make my paintings move.

I came back with a different way of seeing the ones that don't.

Every still painting now feels like one chosen frame in a longer story, and I paint it knowing what comes before and after.

That's the strange gift of learning something new: it rarely stays in its own lane. It walks back into everything you already know, and rearranges it.

The brush is still the brush. I just hold it differently now.

Has a new tool ever changed how you see your old one?`}],sign:"YEKTA."},{slug:"success-wont-fix-it",title:"Success Won't Fix It.",date:"2026-10-28",excerpt:"What making art actually asks of you, and what it doesn't give back. An essay by YEKTA.",cover:{n:"00",w:1600,h:640,alt:"Success won't fix it. An essay by YEKTA"},intro:`Most of us carry a quiet promise around with us.

When the work finally takes off, I'll feel different.

When the right person notices. When the name travels. When the piece lands in the right place.

I want those things too. I'm not pretending otherwise.

But the longer I make work, the more I think that promise is a trap. Here's why.`,sections:[{n:"01",ih:640,h:"1. The hole doesn't fill from outside",alt:"A circle with a red center, untouched by the lines reaching it from outside",t:`We think outward success will change something inside us.

It can make life more comfortable. It can open doors. It doesn't change who you are.

Whatever empty space you hoped it would fill stays exactly where it was.

Some of the most celebrated artists have been deeply unhappy at the peak of their success. Not because something went wrong. Because the thing that was supposed to fix everything didn't.

Success is a result. It's not a cure.`},{n:"02",ih:640,h:"2. Don't spend twenty years waiting to feel better",alt:"A long straight line from a red start to a white end",t:`Imagine working twenty years toward one goal, with no joy along the way, because the goal will make it worth it.

Then you reach it. And nothing changes.

That's where hopelessness comes from. Not from failing, but from arriving and finding nothing there.

If the road isn't worth walking, the destination won't save it.

Do the work because it's interesting to you. Follow what pulls you. The outcome was never yours to predict anyway.`},{n:"03",ih:640,h:"3. Criticism tells you about the critic",alt:"A circle passing through a square filter and coming out red",t:`Every piece I make passes through my filter: my history, my eye, my obsessions.

Then it reaches you, and passes through yours.

So even if we both love the same painting, we probably don't love it the same way, or for the same reasons.

That's why a harsh comment often says as much about the person writing it as about the work.

The strongest artists can read a terrible review and laugh. Not because they don't care, but because they know whose filter they're looking through.`},{n:"04",ih:640,h:"4. The only real competition is you",alt:"Rising bars, the last one red",t:`Awards, rankings, “best of the year” lists: they compare things that can't really be compared. Apples and oranges, with a trophy.

The only honest comparison is with yourself.

Is this the best I can make today? Did I go further than last time?

That's the only race that makes sense, and the only one you can actually win.`},{n:"05",ih:640,h:"5. Success has its own trap",alt:"The same square repeated, each copy fainter",t:`When something works, the temptation is obvious: make more of it.

Maybe you get away with it once more.

By the third time it looks the same, it has stopped being interesting, to the audience and to you.

The danger isn't failure. It's getting comfortable with what already worked.

The artists who last keep pulling the thread further, even when the old version is still paying off.`},{n:"06",ih:640,h:"6. Your job doesn't have to be your purpose",alt:"A red wave moving freely above a steady floor",t:`For about fifteen years, advertising was my job.

There's a romantic idea that if you're a real artist, your art has to pay for everything. I don't buy it.

Your job can be your job. Your purpose can live in the rest of your waking hours.

A job that supports you isn't a betrayal of the dream. It's the floor the dream stands on.

Supporting yourself is a noble thing. Don't let chasing the dream destroy your ability to do it.`},{n:"07",ih:640,h:"7. Pressure to pay the rent changes the work",alt:"A weight pressing a red line down",t:`Put all your eggs in the art basket, with rent due, and something shifts.

You start making what might sell. What might perform. What's safe.

That pressure doesn't make you a better artist. It quietly bends you into a different one.

Stability isn't the enemy of freedom. Often it's what makes freedom possible.`},{n:"08",ih:640,h:"8. There is no Mount Olympus",alt:"An empty pedestal beside a red point on the ground",t:`There's a myth that the people who make what we love are a different species. Geniuses, living on a mountain above the rest of us.

They aren't.

They're people, doing their best. Good at some things, bad at others. Sometimes they find a way to make something beautiful.

So can you. The pedestal is empty. It always was.`},{n:"09",ih:640,h:"9. Teach by how you work",alt:"A path of small steps leading to a red point",t:`People don't like being told what to do.

The best way to inspire someone is to let them see how you carry yourself. How you show up. How you treat the work.

It's hard to teach something you don't practice.

Make things with care, in public, consistently. Someone is watching who needed to see that it's possible.`},{n:"10",ih:640,h:"Know that you don't know",alt:"A small circle with a red center inside a much larger circle",t:`The wisest thing an artist can know is how little they know.

Hold your ideas loosely. Maybe that's true. Maybe it could work. Who knows?

Listen to the small intuitions: take the other street, try the other color, follow the strange idea that doesn't make sense yet.

The moment you're sure you know how it all works, your world gets a lot smaller.

Keep it big. Keep making. Let success come or not. It was never going to fix it anyway.

What are you waiting for success to fix?`}],sign:"YEKTA."},{slug:"globus-sensation",ia:"globus-sensation",title:"Globus Sensation: A Painting That Screams When You Touch It",date:"2026-10-27",excerpt:"An interactive painting: touch the melting man, and a face bursts onto the wall in blood, screams from far away, and slowly fades.",cover:{n:"00",w:1600,h:640,alt:"YEKTA, Globus Sensation. A melting man surrounded by faces of blood"},intro:`Globus Sensation is a painting of a man melting into the corner of a room. Behind him, on the wall, there are faces. When you first open the piece, the wall is empty. Touch the man, and the face closest to where you touched bursts onto the wall in blood. The scream comes a moment later, from somewhere far away, and then the blood slowly runs down the wall and fades. The whole time, he keeps breathing, heavy and wet.

This is how it was made, from the first sketch to the final file.`,sections:[{n:"01",ih:1095,alt:"YEKTA, Globus Sensation. The final painting: a melting man in the corner of a room, faces of blood on the wall"},{n:"02",ih:1152,h:"The sketch",alt:"Line sketch of the man in the corner and the screaming faces around him",t:"It started as a line drawing: the man sitting slumped in the corner, his head dropped to one side, and the faces around him on the wall. The faces were drawn as studies of one thing, a scream, each from a different angle and with a different weight. The corner of the room is just two lines. It's the only architecture in the picture and it gives him nowhere to go."},{n:"03",ih:1148,h:"Blocking in",alt:"The body blocked in with loose strokes while the faces are still pencil lines",t:"Next came the body, blocked in with broad, loose strokes. The faces stayed as pencil lines while the figure took on mass and colour. Warm, raw flesh against the flat grey of the wall. The first drips already show up here, on the shoulder and the chest."},{n:"04",ih:1095,h:"The melt",alt:"The PSD layers: the painting, five separate faces and the torn paper frame",t:`In the final painting the body is coming apart. Skin runs off his shoulders and knees in thick, waxy drips and collects into a pool on the floor around him. The faces were repainted in dark, smeared red, loose and violent next to the slow, heavy melt of the body.

One decision in the painting made everything after it possible: every face was painted on its own layer. The final PSD has seven layers: the painting itself, five separate faces and the torn paper frame.`},{n:"05",ih:1095,h:"Making it alive",alt:"The figure cut out from the wall, its matte refined against the brushwork",t:`I built the interactive version together with an AI coding assistant (Claude). The rule from the start was that it should never feel like an effect laid on top of a painting. Everything that moves had to come out of the painting itself.

To make him breathe, the man had to be lifted off the wall. A segmentation network cut him out together with the pool, and the edges were then refined against the original brushwork so the outline stays faithful to the paint. The wall behind him was rebuilt, so when his body moves there is wall underneath it and not a hole.`},{n:"06",ih:1095,h:"Breathing",alt:"The breathing deformation field over the torso",t:"Only his torso, shoulders and head breathe; the legs and the pool stay still. Each breath is slightly different from the last: a slow, uneven inhale that catches a few times on the way in, a short hold, then a long, heavy exhale. After every scream his breathing gets faster for a while and then settles down again."},{n:"07",ih:1095,h:"The touch map",alt:"The body divided into five coloured zones, each wired to a face on the wall",t:"The body is divided into five zones, each one wired to the nearest face on the wall. Touch his head and one of the faces above him appears. Touch his knee and it's the one on the right; his arm, the one on the left; his foot, the one at the bottom right. There are no buttons and no instructions. The body is the interface."},{n:"08",ih:1095,h:"The blood",alt:"The blood simulation shown as a density field",t:"The splash is simulated in real time on the GPU, and it looks different every time. Each burst is made of several hundred droplets: a few heavy drops, many small ones, thin streaks shooting out from the edges, and a fine mist. They fly outward and stretch in the direction of travel, so the spatter always points away from the body. Each face bursts outward from its centre as though it had just hit the wall."},{n:"09",ih:1095,alt:"Surface normals of the blood film",t:`The surface of the blood is shaded like a real liquid film. Light passes through it and gets absorbed, so thin edges glow bright red and thick pools go almost black. While it's wet, it shines.

Then gravity takes over. Blood runs down from the heaviest parts of each face in narrow drips with a bead at the end. They speed up, stick, slip and slow down again, the way real drips move on a rough wall. For about fifteen seconds after a splash, new drips keep breaking out of the face. The shine goes after roughly ten seconds as the blood dries dark, and the face slowly dissolves, until a minute later the wall is empty again.`},{n:"10",ih:1095,h:"Sound",alt:"Breath, splash and scream, each shown as a synthesized sound",t:`No sound in the piece is recorded. All of it is synthesized live in the browser, so no two breaths, splashes or screams are exactly the same.

Breath: filtered airflow shaped like a throat, with a narrow wheeze and a wet rattle.
Splash: the impact, a wet slap, then a scatter of tiny droplet sounds.
Scream: a synthesized voice. Each of the five faces has its own voice, sent through a long reverb and echo so it sounds like it's coming from far away.

Under everything there's an almost silent room tone, so the space never goes completely dead.`},{n:"11",ih:1095,h:"One file",alt:"The finished piece, with the faces burst onto the wall",t:"The whole piece is a single HTML file of about 3 MB: the painting, the simulation and all the sound. It runs offline, on desktop and on phones, with no server behind it."},{h:"The loop",t:"Without the viewer the piece stays quiet: a man breathing in an empty corner. The faces only appear because you touched him. Every scream is something you caused, and every one fades away until the next touch."}],sign:"YEKTA"},{slug:"attention-is-the-medium",title:"Attention Is the Medium.",date:"2026-10-24",excerpt:"Before paint, before code, before anything. An essay by YEKTA on where attention goes, and where the work goes with it.",cover:{n:"00",w:1600,h:640,alt:"Attention is the medium. An essay by YEKTA"},intro:`Every artist thinks their medium is paint, or pixels, or sound, or code.

I've started to believe the real medium comes before all of that.

It's attention.

Where it goes, the work goes. Where it leaks, the work leaks with it.

And right now, there's a war for it, fought every morning, starting the second you open your eyes.`,sections:[{n:"01",ih:640,h:"1. The first choice of the day",alt:"A phone beside a canvas with a red stroke",t:`Every morning starts with a small fork in the road.

Reach for the phone, and you start the day absorbing what other people made.

Reach for the sketchbook, the canvas, a blank note, and you start the day making something yourself.

Neither choice feels important at 7 a.m.

But the first thing you feed your attention tends to set the tone for everything after it.`},{n:"02",ih:640,h:"2. Make the work away from where you post it",alt:"A studio frame with a red point, and an arrow out to a screen",t:`The strongest work I've made didn't start on a platform. It started in the studio, far from any feed.

Then, when it was ready, I brought it to the platform.

That direction matters.

Bring your real life to the feed. Be very careful about bringing the feed into your real life.

When the feed starts deciding what you make, you've stopped being the artist and started being the audience.`},{n:"03",ih:640,h:"3. Attention is expensive",alt:"A red circle among scattered marks pulling at it",t:`Changing anything, a habit, a skill, a way of painting, costs attention.

And attention is the most limited thing you own. Your brain wants to spend as little of it as possible.

So the real question isn't how to get more time. It's: where is my attention best spent?

Every notification, every argument in the comments, every scroll is a small withdrawal from the same account the work depends on.

Budget your attention like money. Because for an artist, it's worth more.`},{n:"04",ih:640,h:"4. Go all in on what you love",alt:"Scattered lines beside one focused red line",t:`Some people's attention scatters everywhere, until they find the thing they love. Then it becomes a laser.

I recognize that in myself. Give me a painting I believe in, or an interactive idea I can't stop thinking about, and hours disappear.

That intensity is a gift, but only if you aim it.

Whatever your thing is, don't do it halfway. Put your chips down. Be all in.

The path can change over the years. What matters is that each step actually moves forward.`},{n:"05",ih:640,h:"5. Your habits are just stories",alt:"An old line, and a new red line drawn over it",t:`“I'm just not a morning person.” “I'm messy, that's who I am.” “I can't finish things.”

Most of us carry habits we've quietly promoted to identity.

But a habit is mostly a story your nervous system keeps running by default, because it's cheap.

Here's a strange exercise that works: write one page describing yourself as the opposite. The organized one. The one who finishes. You'll know it's not true yet.

Read it anyway. It interrupts the old story, and an interrupted story can be rewritten.

Sticky notes stop working after a day because they stop being new. A new story keeps working because it changes how you see yourself.`},{n:"06",ih:640,h:"6. Calm and alert",alt:"A calm line with a red point resting on it",t:`The best state for creative work isn't hyped. It isn't anxious either.

It's calm and alert at the same time.

Before a session, try sitting still for two or three minutes, just following your breath.

If you can't hold your attention on something that simple for three minutes, it's worth knowing before you ask it to hold a painting for three hours.

A little stress sharpens you. Just make sure you can still be kind, and still sleep at night.`},{n:"07",ih:640,h:"7. Big rewards without effort leave you empty",alt:"A sharp spike falling below the start, then a slow red wave",t:`Anything that gives you a huge burst of pleasure with almost no effort comes with a hidden cost.

After the spike comes a dip below where you started. Ordinary things start to feel dull. You need more just to feel normal.

That's why an evening of endless scrolling can make the studio feel grey the next morning.

The fix isn't more stimulation. It's less, for a while, until simple things feel good again.

Reward should follow effort. When it skips the effort, it starts stealing from the work.`},{n:"08",ih:640,h:"8. Know your sustainable pace",alt:"A red wave moving steadily inside a band",t:`More isn't better. The right amount is.

Figure out how much you can work, consistently, over years, not over one heroic week.

Some people have huge energy. Some have less but spend it more wisely. Both can build a body of work.

Find your groove. You can push maybe a little beyond it. Go too far, for too long, and you run aground.

Burnout isn't a sign of dedication. It's a sign you ignored your own limits.`},{n:"09",ih:640,h:"9. One small message, every morning",alt:"Two points joined by a red line across many faint lines",t:`Art can be a lonely practice. Long hours, mostly alone, mostly in your own head.

One of the simplest things you can do about that sounds almost silly: send someone a good morning message. Every day.

No conversation needed. Just a signal that someone out there notices you're awake.

Be the one who checks in. Show up for people when nothing is wrong.

That's how you build the people who will show up for you when something is.`},{n:"10",ih:640,h:"10. Turn the pain into something useful",alt:"A jagged line that turns into a smooth red curve",t:`Hard times come. Losses, failures, seasons where nothing works.

The most useful thing you can do with them is transform them into something.

A painting. A piece. A new direction. A decision about how to spend the time I have left.

Pain that's turned into work doesn't disappear. But it stops being only pain.

And gratitude doesn't make you lazy. If anything, savoring what you have gives you more energy to reach for what's next.`},{n:"11",ih:640,h:"11. Be careful what you wish for",alt:"A point lit inside a spotlight, and a free red point outside it",t:`I'll be honest. I want my work to be seen. I want my name to travel.

But fame for its own sake has a price. The more people watch you, the less freedom you have to be yourself.

So I try to ask what I actually want underneath it.

Work that reaches people. A few people I love who love me back. Enough to feel safe. The freedom to make what I want without being attacked for it.

Those are the things that make a life rich. Recognition is welcome. It just isn't the point.`},{n:"12",ih:640,h:"Just be there",alt:"A wandering line between a white point and a red one",t:`In the end, what people remember most isn't the big events.

It's the unstructured time. The hours someone simply spent with them, with no plan and no agenda.

The same is true for the people in your life, and for your work.

Give both your attention. Not your scheduled, optimized, half distracted attention. Your real attention.

That's the medium. Everything else is just material.

Where is your attention going today, and is that where you want it?`}],sign:"YEKTA."},{slug:"the-hours-nobody-applauds",title:"The Hours Nobody Applauds.",date:"2026-10-23",excerpt:"On dead time, slow growth, and the work behind the work. An essay by YEKTA.",cover:{n:"00",w:1600,h:640,alt:"The hours nobody applauds. An essay by YEKTA"},intro:`A whole afternoon lying around. Reading. Listening to music. Staring at a wall.

To most people, that looks like wasted time.

To an artist, it's often where the work actually begins.

Nobody claps for those hours. There's nothing to post. Nothing to show. But almost everything I make started in one of them.

Here's what I've come to believe about the work behind the work.`,sections:[{n:"01",ih:640,h:"1. Dead time isn't dead",alt:"A row of full squares with one empty gap holding a red point",t:`What looks like boredom from the outside is rarely boredom on the inside.

It's the space where ideas have room to arrive. Where two unrelated thoughts finally bump into each other.

A calendar packed from morning to night leaves no door open for anything new to walk in.

The empty hours aren't the opposite of the work. They're where it starts.`},{n:"02",ih:640,h:"2. Nobody will give you that time",alt:"A block with a space carved out of it, underlined in red",t:`No one rewards dead time.

Not your family, not your boss, not the feed. The question is always the same: What do you have to show for yourself?

So you have to carve it out yourself, on purpose, and protect it like a meeting you can't miss.

Curating your own life is part of the creative job.`},{n:"03",ih:640,h:"3. You can't count on lightning",alt:"A single spike beside a steady row of red lines",t:`Waiting for inspiration is an amateur's plan.

Anyone can have one great night. The professional is the one who can reach that place again, and again, and again.

And the night you think was brilliant and the night you think was terrible? Look at the work a week later. The difference is usually smaller than it felt.

Lightning in a bottle is luck. A routine that keeps catching it is craft.`},{n:"04",ih:640,h:"4. Prepare more than seems necessary",alt:"Stacked lines of preparation under a single red point",t:`Fifteen years in advertising taught me that the shoot is not where the idea gets solved.

It gets solved before. In the questions you answer in advance. In the problems you see coming.

The real nightmare isn't failing. It's showing up to the moment unprepared, with everyone looking at you, and no answers.

Some minds are fast and spontaneous. Others are slow and methodical, and need to think things through before they can say them well.

Whatever kind of mind you have, the work deserves your preparation.`},{n:"05",ih:640,h:"5. Learn from everyone. Be no one's disciple.",alt:"Many lines gathering into one red line",t:`There's no single right way to make art. There are as many ways as there are people making it.

That's exactly why you shouldn't hand your whole mind to one teacher, one method, one guru.

Take something from everyone. Then let it pass through you and come out as something only you could make.

Following one person completely means outsourcing your own wisdom.`},{n:"06",ih:640,h:"6. You're surrounded by mentors",alt:"Layered frames behind a front frame with a red line",t:`A lot of people wait for a mentor to find them.

But every painter, writer and thinker who ever left a record is available to you, right now.

They put everything they had into that work. It's a concentrated version of a life, waiting to be opened.

I don't always remember the exact lines or the exact brushstrokes. But I remember the essence, and it sticks to me.

You don't need a mentor who knows you. You need the discipline to sit with the ones who left something behind.`},{n:"07",ih:640,h:"7. Learn to like your own mind",alt:"The outline of a head with a red point inside",t:`We hear a lot about liking ourselves. Usually it's about how we look.

But for an artist, the more important question is: Do I enjoy my own head space?

Your interests. Your strange connections. The flow of your thoughts when nobody's watching.

Hours alone in front of a blank canvas are only bearable if you actually like the company.

The most important relationship in a studio is the one you have with your own mind.`},{n:"08",ih:640,h:"8. Your skills need time to catch up with your ideas",alt:"A rising curve slowly reaching a red line above it",t:`In the beginning, your ideas are always ahead of your hands.

I feel that again right now. With interactive pieces and vibe coding, what I can imagine is far ahead of what I can build. Every piece closes the gap a little.

So I need two kinds of patience at once.

Impatience with the work: push every day, as hard as I can.
Patience with the world: don't expect anyone to notice for a while.

Many artists come into their own late. That isn't failure. It's just the length of the road.`},{n:"09",ih:640,h:"9. A day is a big thing",alt:"A circle of the day with a red stretch along it",t:`We treat a day as small. Something to get through.

But a day is enormous.

A few hours of painting, a few hours of study, a film, a book, a walk. Write a reasonable list, and you'll often finish it, and then some.

You can move a whole practice forward in a single day. Stop treating days like they're cheap.`},{n:"10",ih:640,h:"10. Good leaders don't break people",alt:"Different shapes standing on one red line",t:`As an art director, I learned that not everyone needs the same thing.

Some people need space. Some need encouragement. Some need a push. A good leader can tell the difference.

The worst kind of leadership treats everyone like a recruit to be broken down and rebuilt. It assumes nobody wants to do good work unless you shout at them.

Most people already want to do their best. They just need respect, and a clear picture of the goal.

Leading creative people means getting out of the way of what they already are.`},{n:"11",ih:640,h:"Give more than you take",alt:"Rings spreading out from a red point",t:`I believe the world mostly gives back what you put into it.

If you move through it trying to extract, manipulate and take, you might succeed. You probably won't be very happy.

If you move through it trying to give, the work, the people and the opportunities around you start to reflect that.

And sometimes the simplest thing you can give costs nothing. One honest, encouraging sentence to someone just starting out.

It doesn't take much to encourage an artist. One good word can carry someone for years.

Where do your best ideas actually come from?`}],sign:"YEKTA."},{slug:"make-what-only-you-can-see",title:"Make What Only You Can See.",date:"2026-10-22",excerpt:"Notes on creativity, timing and paying attention. An essay by YEKTA.",cover:{n:"00",w:1600,h:640,alt:"Make what only you can see. An essay by YEKTA"},intro:`I don't think creativity is a skill you switch on in the studio.

I think it's a way of looking at the world.

Wanting something to be the best it can possibly be, doing whatever it takes to get it there, and knowing that nobody, including me, really has the answers.

That way of looking makes you a better artist. It also makes you a better partner, a better friend, a better colleague. It's all the same muscle.

Here's what I've learned about it.`,sections:[{n:"01",ih:640,h:"1. We're all creators",alt:"An open eye with a red center",t:`Everyone's way of seeing is as valuable as mine.

Not because everyone makes art, but because everyone notices things no one else does.

The artist's only difference is the decision to take that seeing seriously, and to share it.

Creativity isn't a talent you have or don't. It's attention you choose to pay.`},{n:"02",ih:640,h:"2. The thing you do for love",alt:"A red line rising from a point on a flat horizon",t:`Most of us assume our passion will stay a hobby, and something else will be the real job that pays for it.

For years, advertising was my real job. The personal work lived around it.

But the things we do purely out of love have a way of growing roots when we keep doing them long enough.

You don't always have to chase the shift. Sometimes you just have to keep showing up until it happens.`},{n:"03",ih:640,h:"3. You can't control what connects",alt:"Two identical squares, one surrounded by red rays",t:`This one took me years to accept.

Sometimes you make two pieces you believe are your best. One reaches people. The other disappears.

And the reason might have nothing to do with the work. It came out the same day as something louder. The timing was off. The feed was busy with a bigger story.

There's so much about why work connects that we don't understand.

All you can do is make something good, put it out, and let it go. That's all there is.`},{n:"04",ih:640,h:"4. Talent is only a piece",alt:"A grey curve that stops early, and a red one that keeps rising",t:`I've seen a lot of talented people never get anywhere.

Not because they lacked talent, but because they lacked the stubbornness to keep showing up.

Talent gives you a head start. The work ethic decides whether you finish the race.

For some people, the work ethic outruns the talent completely.`},{n:"05",ih:640,h:"5. In a real collaboration, the best idea wins",alt:"Lines from many points meeting at one red center",t:`Fifteen years of agency brainstorms taught me what collaboration isn't.

It isn't everyone in a room trying to get their own idea in.

Real collaboration is when everyone works toward whatever is best for the whole thing. Whether the idea is yours or someone else's doesn't matter.

If you're truly invested, you want the best idea to win. Not your idea.

The best rooms I worked in felt like that. The worst ones felt like a competition nobody won.`},{n:"06",ih:640,h:"6. The personal is what makes it great",alt:"A grid of circles, one of them red and imperfect",t:`What makes work great is the personal. With all its imperfections. With all its strangeness.

How you see the world differently from everyone else is the whole point of sharing your work.

Derivative voices find what other people seem to want and repeat it, because they've seen it succeed.

Sometimes that works for a while. It never lasts. It never changes anything.

The artists who change things are often the ones you don't understand at first, and slowly come to love.`},{n:"07",ih:640,h:"7. Don't make what you think they'll like",alt:"A line curving toward a target, and a red line going its own way",t:`“I don't really like this, but I think people will.”

That's a losing way to play the game.

We're not smart enough to predict what someone else will like. Nobody is.

Make what's personal to you. Push it as far as it can go. Push the edges.

The people who are meant to resonate with it will find it.`},{n:"08",ih:640,h:"8. Ideas whose time has come",alt:"A wave with a red point riding its crest",t:`Have you ever had an idea, didn't act on it, and six months later saw someone else do it?

They didn't steal it. It was simply time for that idea. It was in the air, and someone caught it.

I think ideas move like waves. Anyone can catch one if they're paying attention, they see it coming, and they paddle every time they get the chance.

Sometimes you catch the ride, and it's remarkable. It doesn't come from planning. It comes from the doing.

If you don't make it, maybe someone else will. So make it.`},{n:"09",ih:640,h:"9. The best artists have the best antenna",alt:"An antenna with a red tip among scattered signals",t:`We all live in the same world. We all see the same things.

The best artists simply have a better antenna for what's coming through.

Part of that comes from not fully believing what the structure around you assumes to be true. Questioning the obvious. Being surprised by things everyone else walks past.

That surprise is where the work starts. It's why something unexpected makes you laugh, and why a strange image stops you in a feed.

An artist isn't someone who invents from nothing. It's someone who notices first.`},{n:"10",ih:640,h:"Stay open",alt:"An open circle with a red point inside",t:`We're always collaborating with the world around us. Taking things in, letting them change us.

A phrase overheard in a café that solves a title. A texture on a wall that becomes a background. A recommendation you'd normally ignore, that turns out to be exactly what the piece needed.

When you're open and looking, these clues show up all the time.

And often, right when you need them.

What clue showed up for you this week, right when you needed it?`}],sign:"YEKTA."},{slug:"a-name-is-built-layer-by-layer",title:"An Artist's Name Is Built Like a Painting: Layer by Layer.",date:"2026-10-22",excerpt:"What 15 years of building brands taught me about building my own. An essay by YEKTA.",cover:{n:"00",w:1600,h:640,alt:"A name is built layer by layer. An essay by YEKTA"},intro:`Copy this format. Steal this hook. Post at this hour.

If you're building a name online, you're drowning in advice like that.

I spent around 15 years as an art director, building brands for other people. Now I'm building one around my own work, and I'm learning that almost none of those tricks matter without a foundation underneath.

Here's the foundation, the way I see it as an artist.`,sections:[{n:"01",ih:640,h:"1. Pick the destination before you drive",alt:"A dotted road winding toward a red target",t:`If you get in a car with no destination, you can't choose a route. You can't even tell whether you're getting closer or further away.

A personal brand is the same.

It costs time, energy, privacy, and a lot of nerve. Without a clear reason, you'll quit the first time it gets hard.

So before the next post, ask: what am I actually trying to get from this?

Recognition? A gallery show? A community around the work? The answer changes everything that follows.`},{n:"02",ih:640,h:"2. Four questions, asked backwards",alt:"Four circles linked by arrows pointing back from a red one",t:`Start from the end and walk back to today.

One: What outcome do I want?

Two: What would I need to be known for to get there?

Three: What would I need to actually do to be known for that? Because you're known for what you do, not what you say.

Four: What do I need to learn before I can do it?

Now you have a map, and a way to measure every post: does this move me toward the outcome, or away from it?`},{n:"03",ih:640,h:"3. Choose your pond before the ocean",alt:"Rings widening out from a small red center",t:`Most people jump straight into the ocean. “Art.” “Design.” “Creativity.”

And there they compete with people who've been doing it for decades.

Start in a pond where your actual experience makes you stand out. For me, that's conceptual digital painting and interactive pieces built around it. Not “art” in general.

As your experience grows, the brand can grow with it: pond, then river, then lake.

But move up because your experience allows it, not because you're bored. Otherwise you're just repeating what the bigger fish already said.`},{n:"04",ih:640,h:"4. You can't fake the receipts",alt:"Stacked lines like layers, the lowest one red",t:`Here's the uncomfortable truth.

Why should anyone listen to you? Because of what you've actually done. Your work, your wins, your failures.

There's no shortcut for that. Skepticism online is at an all time high. The first thing people ask is: is this person real?

So collect your receipts. Finished pieces. Work that took months. Lessons that cost you something.

Each one is a layer of trust.`},{n:"05",ih:640,h:"5. Expert or student? Be honest.",alt:"A full circle beside a red circle still being drawn",t:`There are two honest positions.

The expert has done the thing and shares how. The student is in the middle of doing it, and shares the experiments and the results as they happen.

Both work. Pretending to be an expert when you're a student is just lying, and people feel it.

I'm both. With 15 years in art direction, I can speak about composition, concept and visual language as an expert.

With interactive art and vibe coding, I'm openly a student, learning in public, piece by piece. That honesty is part of the work.`},{n:"06",ih:640,h:"6. A brand is just a pairing, repeated",alt:"A circle joined to a red square by a dashed line",t:`Forget logos and color palettes for a second.

A brand is when people automatically connect you with something.

A good brand is an intentional pairing, repeated consistently. Not once. Not on special occasions. Every time.

A red thread on black. Conceptual weight. Hand painted work. The same few ideas, showing up again and again, until people think of them before they see my name.

Decide what you want to be paired with. Then wear it every single day.`},{n:"07",ih:640,h:"7. Know what you won't be paired with",alt:"A red point inside a circle, with scattered dots kept outside",t:`What you avoid builds your brand as much as what you choose.

If you want to be trusted, don't keep showing up next to people and trends that aren't.

Every association becomes a lens your audience sees you through.

Choose carefully, or your brand turns into a cage instead of a home.`},{n:"08",ih:640,h:"8. Contrarian, not controversial",alt:"Many arrows pointing one way, and one red arrow pointing back",t:`The strongest lever for standing out isn't a hook or a thumbnail.

It's seeing your field differently from most people in it.

Here's a simple exercise. On the left, write what people in your field keep saying or doing that you genuinely disagree with. On the right, write the opposite: what you believe instead.

Mine: in a feed full of generated images, every painting of mine is painted by hand. And while most people use AI to skip their growth, I use it to speed mine up.

Contrarian means it's a belief you can't help sharing. Controversial means you're saying it to get a reaction. Only the first one builds anything.`},{n:"09",ih:640,h:"9. Optimize for trust, not virality",alt:"A red staircase beside a single sharp spike",t:`Going viral isn't bad. Chasing it is.

A random clip can explode and bring you thousands of people who don't care about your actual work.

Attention isn't belief. Someone can be famous and still not be trusted to deliver what you need.

Virality is a spike. Trust is a staircase. Only one of them keeps you climbing.`},{n:"10",ih:640,h:"10. Trust is a promise you keep, again and again",alt:"Equal lines repeated, one after another",t:`Here's the simplest definition I know.

Trust is how much someone believes you'll meet their expectations, based on what you've done before.

So you build it the obvious way: set an expectation, then meet it. Over and over.

For an artist, that means: say what kind of work you make, then keep making it. Show up when you said you would. Deliver the piece the way you described it.

Do that long enough, and people would have to work hard not to trust you.`},{n:"11",ih:640,h:"Expect nothing for three years",alt:"A long row of small ticks ending in one tall red mark",t:`This sounds crazy, but it's the most useful expectation I know.

Go in expecting no real result for the first 36 months.

Some people break through in months. Most don't. If you expect a quick win and don't get it, you quit. If you expect a long road and something happens early, it's a gift.

This isn't lowering ambition. It's protecting it.

The only way to win this game is to still be playing. The people who last are the ones who can keep going before anything starts paying back.

A name is built like a painting. Layer by layer. Most of the layers nobody sees.

What do you want people to think of when they hear your name?`}],sign:"YEKTA."},{slug:"a-single-frame",title:"A Single Frame in a Movie That Never Ends.",date:"2026-10-20",excerpt:"On being tiny, and why that sets you free. An essay by YEKTA.",cover:{n:"00",w:1600,h:640,alt:"A single frame in an endless movie. An essay by YEKTA"},intro:`You are here somewhere.

I can't see you. You're too far away. But you're here.

On a strange, wet rock, floating in its assigned spot in an endless dark.

Nobody knows exactly why. You don't. I don't.

I keep coming back to this thought whenever my work starts to feel like the most important thing in the universe. It usually helps.`,sections:[{n:"01",ih:640,h:"1. You are tiny",alt:"A large circle with one small red point on its edge",t:`This rock is small. And you are small on it.

Zoom out a little. Smaller.

Zoom out more. Smaller still.

So small your own brain can't really hold the scale of it.

A tiny you, on a tiny rock, surrounded by a space that could be everything and nothing at once.`},{n:"02",ih:640,h:"2. And your time is short",alt:"Rings widening around a tiny red center",t:`The rock will give you what you need to live on its surface for a while.

Depending on your mood, that while feels long or like no time at all.

Compared to almost everything else, it's barely a blink.

One frame in a movie that never ends. A frame you could cut out, and the movie wouldn't change.`},{n:"03",ih:640,h:"3. Even the remembered are forgotten",alt:"A strip of film frames, one outlined in red",t:`If you're lucky, some people will miss you when you're gone. They'll grieve, and then, because life demands it, they'll slowly move on.

If you're unusually lucky, you'll make something that reaches further. A painting. An idea. A body of work.

More people will remember you, for a little longer.

Most of them never knew you. They'll remember a version of you built from their own ideas.

And then they'll be gone too.`},{n:"04",ih:640,h:"4. The work loses its nametag",alt:"A row of name tags, each smaller and fainter, the first with a red line",t:`This is the part that stings for an artist.

I make work hoping it will be seen. I want my name to travel further than my studio.

But everything we make, good or bad, big or small, eventually loses its nametag.

The painting stays for a while. The name drifts off. The meaning becomes someone else's.

Strangely, that doesn't make me want to stop making. It makes me want to stop making for the wrong reasons.`},{n:"05",ih:640,h:"5. The moment that feels like everything",alt:"A dotted frame hanging by a thin line over a red point",t:`Think about what you're nervous about right now.

A pitch. A drop. A post. A conversation you've been avoiding. A piece you're afraid to show.

It feels like your whole life hinges on it. Like the fate of reality is resting on your shoulders.

It isn't.

You might get it wrong. You might fail. And everything will still be okay.`},{n:"06",ih:640,h:"6. The absurd, beautiful playground",alt:"A red scribble playing inside a circle",t:`Because against every possible odd, you're here.

On a rock that makes life. Life that makes more life. Life that thinks, feels, wonders, and paints.

In the middle of all that nothing, you got a playground. A consciousness. A capacity for awe.

The only real mistake is not noticing.

To never relax enough to enjoy the hilarious, overwhelming absurdity of being a someone on a rock, in a galaxy, in a universe, in a who knows what.

It means nothing beyond itself. And that's exactly where the freedom is.`},{n:"07",ih:640,h:"Worst case",alt:"A line dipping down to a red point and rising back",t:`So be kind. Be decent. Have fun. Love, laugh, cry. Try, fail, and try again.

Make the strange thing. Post the risky piece. Show up to the blank canvas.

Do it with honesty, effort, and care.

And the worst case?

You did your best, you were yourself, it didn't work out, and you moved on. Like everything else.

That's not a tragedy. That's the whole deal. And it's a pretty good one.

What would you make today if you remembered how small the stakes really are?`}],sign:"YEKTA."},{slug:"discipline-was-never-about-force",title:"Discipline Was Never About Force.",date:"2026-10-20",excerpt:"It's about what your brain expects. Why willpower fails, and five ways to retrain how effort feels. An essay by YEKTA.",cover:{n:"00",w:1600,h:640,alt:"Discipline was never about force. An essay by YEKTA"},intro:`There are about forty seconds every morning that decide the whole day.

The alarm goes off. Before you've had a single conscious thought, some part of you has already done the math. The cold floor. The long day. The canvas you swore you'd finally start.

Your hand reaches out. The alarm goes quiet. You lost a fight you weren't even awake for.

Then the guilt arrives. A new plan, a cleaner list, three good days. Then the same sentence again: What is wrong with me?

Probably nothing. Here's what I've learned about discipline, from years of showing up to a blank canvas.`,sections:[{n:"01",ih:640,h:"1. The fight you weren't awake for",alt:"A clock face with a short red arc",t:`Most people will tell you the answer is willpower. Want it more. Stop making excuses. Push through.

I tried that for years.

It worked for three days at a time, and then it didn't.

If force were the answer, the people who tried the hardest would be the most disciplined. They usually aren't. They're the most exhausted.`},{n:"02",ih:640,h:"2. Disciplined people aren't fighting",alt:"Two arrows pushing against each other above a calm red line",t:`Here's what changed how I think about it.

The most disciplined people aren't better at forcing themselves. They barely force themselves at all.

Research on self control keeps pointing to the same thing: people with the most of it report fewer cravings, less inner conflict, less resistance.

They aren't winning the fight.

They've arranged their lives so the fight rarely starts.`},{n:"03",ih:640,h:"3. Effort is a feeling, and feelings can be trained",alt:"A grey line slowly turning red",t:`Effort isn't only a decision. It's a sensation.

The weight in your chest before a hard session. The pull toward the exit.

And like a taste or a smell, a sensation can be conditioned.

When effort is repeatedly followed by something good, the feeling of effort itself starts to mean something good is coming.

Liking hard work isn't a personality you're born with. It's an association you learn. Some people learned it by accident. Most of us learned the opposite.`},{n:"04",ih:640,h:"4. You don't have a discipline problem. You have a prediction problem.",alt:"A red signal moving back from the reward to what comes before it",t:`The brain's reward signal doesn't wait for the reward. It moves backwards, to whatever reliably predicts it.

That's why reaching for your phone feels like relief before you've even unlocked it. The phone predicts something good.

Now ask the uncomfortable question: what does opening your sketchbook predict? What does the first minute at the desk predict?

For most of us: strain, self criticism, and the discovery of how far behind we are.

So the brain flinches. Not because you're lazy, but because it learned well.`},{n:"05",ih:640,h:"5. Trained to clap at the finish line",alt:"A long grey path ending at a red flag",t:`Think about what actually got rewarded growing up.

The grade. The trophy. The finished project. Never the three weeks of ugly, boring work behind it.

In advertising it was the same. Everyone applauds the final campaign. Nobody celebrates the forty rejected drafts it took to get there.

So the nervous system learns a reasonable lesson: effort is the toll you pay at the gate. The good part is always somewhere else.`},{n:"06",ih:640,h:"6. Conditioning yourself backwards",alt:"Repeated rising strokes that drop off, the last one red",t:`Here's the cruel part.

When you finally force yourself through a session, how does it end?

Rarely with satisfaction. It ends with: That was bad. I barely did anything. Tomorrow I need to do twice as much.

The last thing your brain files next to the feeling of effort is punishment.

Every forced, self critical session is a rep that teaches you to hate the work. The harder you push like that, the deeper the aversion. More force is just more reps of the wrong thing.`},{n:"07",ih:640,h:"Fix 1. Pay the effort, not the outcome",alt:"A row of check marks, the last one red",t:`Results are slow and mostly out of your control. They make terrible teachers.

So I reward the act instead. The moment a session ends, before I judge anything, I mark it. I showed up.

Not “the painting is good”. Just “I was there”.

My ego hates this. It feels like rewarding mediocrity. But I'm not grading the work here. I'm teaching my nervous system that showing up pays.`},{n:"08",ih:640,h:"Fix 2. Put the reward at the door",alt:"A door with a red point at its threshold",t:`If the brain's reward moves to whatever comes first, put something good at the entrance, not the exit.

An album you only play while painting. A coffee you only drink at the desk. A chair you only sit in to work.

The rule: it has to be exclusive. If you get it anyway, it predicts nothing.

Honestly, this effect fades. Treat it as what gets you through the door in the first month, not what carries you for years.`},{n:"09",ih:640,h:"Fix 3. Make the start absurdly small",alt:"A tiny red square in the corner of a large faint frame",t:`The brain doesn't resist work. It resists the imagined size of the work.

“Finish the painting” triggers the flinch.
“Open the file and lay down one color” doesn't.

Shrink the entry until saying no feels ridiculous. And if you stop there, it still counts.

Habits form through repetition in a consistent context. And missing one day doesn't reset anything.

The people who fail aren't the ones who slip. They're the ones who quit.`},{n:"10",ih:640,h:"Fix 4. Design the room, not your resolve",alt:"A room with a red point at its center and a phone outside it",t:`Disciplined people don't resist more temptation. They meet less of it.

Every decision you make about your space while you're calm is a fight your tired self at midnight doesn't have to win.

Phone in another room, not face down on the desk. The file already open. The brush already chosen.

Removing temptation isn't weakness. It's exactly what the strongest people already do.`},{n:"11",ih:640,h:"Fix 5. Never end on failure",alt:"A wavering line that ends rising in red",t:`This is the smallest one, and maybe the most powerful.

The last thirty seconds of a session are what your brain remembers.

So don't close the file mid spiral, staring at the part that isn't working. Finish one small thing you can actually finish: one clean edge, one resolved shadow. Then stop, on purpose, while it still feels good.

Tomorrow your brain checks its records before you sit down. You get to write those records.`},{n:"12",ih:640,h:"The work doesn't get easier. The argument gets quieter.",alt:"A red line passing straight through a square",t:`I'll be honest, because most people in this space aren't.

Hard things stay hard. A painting still resists you. Heavy stays heavy.

What disappears is the negotiation. The forty seconds at the alarm. The courtroom that convenes every time you sit down. The daily vote on whether you're the kind of person who does this.

On the other side, effort stops feeling like punishment. It doesn't become pleasure exactly.

It just feels like yours.

You were never broken. You were trained by a system that only applauded outcomes. And training can be redone.

Which of the five is your missing piece?`}],sign:"YEKTA."},{slug:"something-is-coming",title:"Something Is Coming. Meanwhile, I'm Still Here.",date:"2026-10-19",excerpt:"On living with an uncertain future, the arrival that never arrives, and building a small version of the world you want, right now. An essay by YEKTA.",cover:{n:"00",w:1600,h:640,alt:"Something is coming. An essay by YEKTA"},intro:`I have this feeling that something is coming.

Not in a prophetic way. I'm not reading tea leaves or building a bunker.

It's quieter than that. A low hum under everything. A sense that we're heading toward something, and nobody can tell you what it looks like.

If you feel it too, you're not alone. I think most of us do. Here's what I've been thinking about it, from my studio.`,sections:[{n:"01",ih:640,h:"1. The future stopped loading",alt:"A loading wheel with one red spoke",t:`There was a time when the future was easy to imagine.

It wasn't necessarily going to be great. But you could picture something.

Now I try to imagine four years from now, which is nothing, and my brain just gives me the spinning wheel.

The future hasn't disappeared. It has just stopped loading.`},{n:"02",ih:640,h:"2. Too many endings to prepare for",alt:"One point branching into many possible paths",t:`It's not that we don't know what to worry about. We have too many options.

AI. The economy. The climate. Whatever was trending this morning.

One headline says AI will erase millions of jobs. The next says it will bring an age of abundance.

Some days I'd almost prefer one clear catastrophe. At least you'd know what to prepare for.

Uncertainty isn't one fear. It's all of them at once, with none of them confirmed.`},{n:"03",ih:640,h:"3. Possibly bad news is worse than bad news",alt:"A door left ajar",t:`Give me bad news, and eventually I'll figure out what to do with it.

Give me possibly bad news, and I can dwell on it for months.

Uncertainty leaves the door ajar. And your mind keeps wandering back in, adding new furniture every time.

Modern life is very good at handing you more furniture.`},{n:"04",ih:640,h:"4. The seduction of certainty",alt:"A straight line drawn through a field of scattered dots",t:`Uncertainty doesn't always make us wiser. Sometimes it just makes us desperate for anything solid.

Which explains the appeal of people who claim to know exactly what's coming. Who caused it. What happens next.

They have the charts. They have the proof. They usually have a three hour podcast.

“Nobody really knows” is one of the hardest sentences to live with.

But a straight line drawn through fog is still a guess.`},{n:"05",ih:640,h:"5. Living on the threshold",alt:"A red point between a solid square and a dotted one",t:`There's a word for this feeling: liminal.

It's the in between. You've left one state, but you haven't entered the next one yet.

I don't think many of us still believe in the old version of the future. Work hard, things improve, retire, rest.

But nobody has drawn the new map yet either.

The old map no longer works, and the new one hasn't been printed. That's where we're standing.`},{n:"06",ih:640,h:"6. Don't burn the house. But I have notes.",alt:"A house with a new roof sketched over it in red",t:`Here's the contradiction I can't shake.

I don't want things to collapse. I like electricity. I like hot water.

And still, when I look at how modern life is organized, part of me thinks: this can't be the final draft.

It's like saying, please don't burn the house down. But if we're rebuilding anyway, I've sketched a few ideas.

We're not only afraid of the future. Some of us are waiting for it to settle an argument the present can't.`},{n:"07",ih:640,h:"7. The arrival that never arrives",alt:"A red point before a row of flags, each one further away",t:`We do a smaller version of this in our own lives.

Once I finish this series. Once the work sells. Once things calm down. Then I'll finally enjoy it.

Every time I got close to a destination, another one was standing right behind it.

My piece Futility lives right here: a wall cracks and falls, and an identical wall appears behind it. Forever. The effort never ends, and the destination never comes.

There's a name for this too: the arrival fallacy. The belief that happiness is waiting at the next destination.`},{n:"08",ih:640,h:"8. On hold with your own life",alt:"A looping wave with one red stretch",t:`It's like being on hold with your own life.

Every few years a recorded voice reminds you your call is very important.

The music loops. You keep waiting. Life keeps refusing to clear its schedule for you.

And now we're doing the same thing on a bigger scale. Waiting for AI, the climate, the economy to finally make sense before we start living properly.

How long do you stay on hold before you realize nobody is coming back to the line?`},{n:"09",ih:640,h:"9. A slot machine for history",alt:"A phone with a red notification dot",t:`Part of this feeling might come from the device in our pocket.

Everything, everywhere, all the time, delivered straight into our nervous system. In bed. On the train. In the bathroom.

You check: something happened. You check again: something else happened.

It starts to feel like history itself is accelerating toward a cliff.

Maybe it is. Or maybe it's what humans have always felt, just at a volume no human was built for.

Big changes are real. But the phone turns the volume all the way up.`},{n:"10",ih:640,h:"10. Build the small version now",alt:"A small red square inside a large dotted frame",t:`There's an idea I keep returning to.

Instead of waiting for the whole world to change, build a small version of the world you want to live in, right now.

For me, that's my studio.

I can't fix the future. But I can make a room where things are made slowly and with care. Where a painting can move, listen and loop. Where the work means something to the person standing in front of it.

The future probably won't arrive in one big reset. It arrives in pieces. And some of those pieces we get to make ourselves.`},{n:"11",ih:640,h:"Meanwhile, I'm still here",alt:"A single red point",t:`Maybe something huge is coming. Maybe we're living through the start of a real transition.

If so, we'll find out soon enough. The phone will make sure of that.

But it's easy to spend years believing the important part of your life is somewhere up ahead.

I don't want to do the same thing with history.

While we keep checking, life keeps happening.

So I'm going back to the studio.

What are you building now, instead of waiting?`}],sign:"YEKTA."},{slug:"slop-isnt-a-style",title:"Slop Isn't a Style. It's an Intention.",date:"2026-10-19",excerpt:"Notes from an art director who vibe codes his art: what slop really is, what it isn't, and how he uses AI without letting it make the decisions.",cover:{n:"00",w:1600,h:640,alt:"Slop isn't a style. It's an intention. An essay by YEKTA"},intro:`Everything is slop now.

Content slop. Music slop. Art slop. Movie slop. Even food gets called slop.

The word showed up a while ago and quickly ate the whole internet. Now it's the default reply to anything someone doesn't like.

I've spent 15 years as an art director, and now I make art with my hands and with vibe coding. So I care about this word more than most. When a word means everything, it stops meaning anything.

Here's what I think slop actually is, and what it isn't.`,sections:[{n:"01",ih:640,h:"1. What slop really means",alt:"A grid of identical grey squares",t:`Before it was a meme, slop had a clear meaning.

Something made with minimal effort, mass produced, built to profit from the people consuming it, without caring whether they actually get anything from it.

Think of the food that keeps you alive but nobody expects you to enjoy.

Bare minimum. Endlessly repeated. Indifferent to the person on the other end.

That's slop.`},{n:"02",ih:640,h:"2. Bad is not slop",alt:"A staircase reaching up, its last step breaking off in red",t:`A film with a huge budget and a broken story is bad.
It isn't slop.

An ambitious painting that doesn't quite land is a failure.
It isn't slop.

Failure means someone reached for something and missed.
Slop means nobody reached at all.

I'll take an honest failure over a perfectly safe nothing every time.`},{n:"03",ih:640,h:"3. “Slop” has become a lazy review",alt:"A circle, a square, a triangle and a wave crossed by one red line",t:`Scroll through any comment section. Something new, something different, something you just didn't vibe with: slop.

Different shapes, one stamp.

And here's the irony: calling everything slop is itself the lowest effort take you can give.

It skips the thinking. It skips the looking. It's a one word verdict on work you didn't actually look at.

If you don't like something, say why. That's the difference between criticism and noise.`},{n:"04",ih:640,h:"4. Copying vs. adding",alt:"A circle and its dotted copy, beside a circle that grows a red line",t:`Taking something that already exists isn't automatically slop. Every artist builds on what came before.

The question is simple: what did you add?

Repost it with a new caption and you've added nothing.
Retrace it in a different color and you've added nothing.

Bring your eye, your story, your obsession, a new way of seeing, and now it's yours.

It's like copying homework and changing a few words. You're still not adding anything to what already exists.`},{n:"05",ih:640,h:"5. Everything has an audience",alt:"A field of grey dots with a small red group",t:`Not everything that isn't for you is slop.

Good work is usually made for someone specific. Cast a real net and you catch twenty people out of a hundred, and those twenty truly get it.

Try to please all hundred and you have to sand off every edge until there's no personality left.

Made for everyone usually means made for no one.

If a piece doesn't speak to you, maybe it wasn't talking to you.`},{n:"06",ih:640,h:"6. The art director's eye",alt:"An empty template layout with placeholder image and text lines",t:`Here's where I'll be honest.

I walk into a café and see a menu, a poster, a flyer, and I can tell in a second it was generated and shipped without a single human decision.

The same faces. The same fonts. The same perfect, empty balance.

Nothing is wrong with it. And nothing is right with it either. It's a layout with no one behind it.

That's the real AI slop. Not the tool, but the absence of a person making choices.`},{n:"07",ih:640,h:"7. Yes, I use AI. Just not the way most people do.",alt:"A red thread passing through a grid",t:`I'd be lying if I pretended otherwise. AI is in my studio every day. But most people use it to skip the work: type a prompt, get a finished image, post it, move on. I use it to do more of the work, not less.

For me, AI is a teacher. When I wanted my paintings to move, loop and respond, I didn't know how to build that. So I vibe coded, broke things, asked why they broke, and tried again. Every interactive piece taught me something I couldn't do the week before.

It's also a sparring partner. I test ideas against it, argue with it, ask it why something works and why something doesn't. I come out of those conversations knowing more, not depending more.

What it never gets is the source. The idea is mine. The painting is mine. The meaning, the struggle, the reason a wall keeps falling in an endless loop, all of that comes from a human who cares about it.

Most people use AI to replace their growth. I use it to speed mine up.
A thread can pass through a machine and still be the same thread.

The moment the tool starts making the decisions instead of you, you've stopped making art and started making output.`},{n:"08",ih:640,h:"8. The real test",alt:"A red arc from a maker to a receiver",t:`So what is slop, really?

It's not the format.
It's not the tool.
It's not the budget.
It's not whether you personally like it.

It's one question: did the maker care how this would land on the other side?

If the answer is no, if it was made only to extract a click, a sale, or a minute of your attention, that's slop. However polished it looks.

If the answer is yes, it might be rough, strange, or not for you. But it isn't slop.`},{n:"09",ih:640,h:"9. They'll call it slop anyway",alt:"Scattered lines bursting around a red point",t:`Here's what I've learned from putting work online:

Someone will call it slop. No matter how careful, how personal, or how slow it was.

Some people just like disliking things.

You can't control the word they choose.
You can only control whether it's true.

Make sure it isn't. Then let them say whatever they want.`},{n:"10",ih:640,h:"Make what you'd want to receive",alt:"A slightly crooked red square",t:`The opposite of slop isn't perfection.

It's attention.

A crooked line someone actually meant beats a flawless one nobody chose.

So before you post, before you ship, before you call someone else's work slop, ask yourself one thing:

Would I want to receive this?

If yes, make it. If no, make it better.

What's something people call slop that you think isn't? Or the other way around?`}],sign:"YEKTA."},{slug:"not-everyone-will-like-your-work",title:"Not Everyone Will Like Your Work. That's Where Freedom Starts.",date:"2026-10-19",excerpt:"Being willing to be disliked doesn't mean caring less about people. It means caring about people without being controlled by them. An essay by YEKTA.",cover:{n:"00",w:1600,h:640,alt:"Not everyone will like your work. An essay by YEKTA"},intro:`I post a piece I spent weeks on.

Then I watch a number.

Ten likes. Someone else posts something that looks half finished and gets five hundred.

Nothing about my work changed in that minute.
Only a number on a screen changed.
And somehow it had the power to change how I felt about myself.

If you make anything and put it into the world, you know this feeling. Here's what I've learned about getting out of it.`,sections:[{n:"01",ih:640,h:"1. The question you live inside",alt:"A ring of grey dots around a single red point",t:`Without noticing, you start organizing your life around one question:

What do other people think of me?

You watch how they look at you. Whether they reply. Whether they invite you. Whether they share your work.

Most of the time, nobody actually said anything bad.
The whole trial is happening inside your own head.

But it still changes how you act. You speak more carefully. You compare more. You start shaping yourself into the version you think will be accepted.

And you forget to ask the question that matters more:
What kind of person, and what kind of artist, do I actually want to be?`},{n:"02",ih:640,h:"2. A number is not a verdict",alt:"A short red bar beside a tall white line",t:`Ten likes is not a review of your work.
Five hundred likes is not a review of theirs.

Timing, algorithms, who was online, who was in a bad mood. A hundred things move that number, and almost none of them are you.

Yet we hand that number the right to tell us who we are.

The work is the same work before and after you look at the screen.`},{n:"03",ih:640,h:"3. Approval is a string someone else holds",alt:"A thin string holding a red point",t:`Fifteen years in advertising taught me this the hard way. Every idea I made was judged by a client, a boss, a room full of people.

Then I started posting my own art, and realized the room had just become the whole internet.

Somewhere in between, I had to accept a simple truth:

No matter how good you are, some people will not like you.
That's not a failure. That's arithmetic.

If your happiness depends on being liked, it depends on something that doesn't belong to you.

You can be kind, and still be disliked.
You can work hard, and still be criticized.
You can make your best piece, and still not be anyone's favorite.

The more you need their approval, the less of your life is yours.`},{n:"04",ih:640,h:"4. Your past doesn't decide. Your meaning does.",alt:"A flat white line, then a rising red curve",t:`This idea is uncomfortable, because it hands the pen back to you.

What happened to you matters. It shapes you.
But you are not only a product of it. You also decide what it means.

A rejected submission can be proof that you're not good enough.
Or it can be just a thing that happened on a Tuesday.

Same event. Two meanings. Two completely different lives.`},{n:"05",ih:640,h:"5. The fear that protects you",alt:"A red arrow stopping before a door",t:`This one is hard to hear.

Sometimes the anxiety isn't stopping us. It's serving us.

If I never submit the piece, nobody can reject it.
If I never post the risky work, nobody can tell me it's bad.
If I never show up, I never find out I wasn't enough.

The fear feels like a wall.
Sometimes it's a door we've decided not to open.

Ask yourself honestly: what is this fear protecting me from?`},{n:"06",ih:640,h:"6. People are not contracts",alt:"Two circles joined by a line with red tally marks",t:`I supported you, so you should support me.
I shared your work, so you should share mine.
I showed up for you, so where were you?

That's where resentment begins.

When kindness has a hidden invoice, it was never kindness. It was a transaction.

Relationships get exhausting the moment you start keeping score. Give because you want to give. Then let it go.`},{n:"07",ih:640,h:"7. Their win is not your loss",alt:"Two curves rising side by side, one red",t:`Someone your age gets the big collector.
Someone gets the gallery show.
Someone's piece goes everywhere.

If your worth depends on being ahead, their success feels like your failure.

It isn't.

Their rise doesn't make your work smaller. Their followers don't make your voice quieter.

Life isn't a race with one winner. Most of us are climbing different hills.`},{n:"08",ih:640,h:"8. Contribution over recognition",alt:"Rings spreading out from a red center",t:`So what replaces the need for approval?

The answer I keep coming back to: contribution.

Not fame. Not a million followers. Just the honest sense that your existence is useful to someone.

Teaching someone what you know. Making one person feel understood by a painting. Doing your work honestly.

When you genuinely feel useful, you stop needing a stranger to tell you that you're valuable.
You already know.`},{n:"09",ih:640,h:"9. Don't postpone your happiness",alt:"A line ending in a red point",t:`I'll be happy when the piece sells.
I'll be happy when people finally see what I'm doing.
I'll be happy when I'm respected.

You can spend your whole life in that waiting room.

Keep the ambition. Keep working. Keep wanting more.

But find the meaning in the making itself.

Life isn't waiting at the finish line. It's happening at the easel.`},{n:"10",ih:640,h:"10. Ask a better question",alt:"A small white circle and a larger red one, divided by a line",t:`Next time you catch yourself asking “Do they like me?”
ask: “Do I like who I'm becoming?”

Next time you compare, ask:
“Am I unhappy with my life, or only with how theirs looks?”

Next time fear of judgment stops you, ask:
“If I knew some people would dislike me anyway, what would I choose?”`},{n:"11",ih:640,h:"Where freedom begins",alt:"A grid of grey dots and one red point outside it",t:`I don't think anyone solves this once and for all.

I still care too much some days. I still compare. I still refresh.

Maybe the goal isn't to stop caring.
Maybe it's to notice when you've handed someone else's opinion too much power, and take it back.

Being willing to be disliked doesn't mean caring less about people.

It means caring about people without being controlled by them.

That's where the real work starts. And the real freedom.

What would you make this week if you knew some people would dislike it anyway?`}],sign:"YEKTA."},{slug:"too-many-interests",title:"I Have Too Many Interests. It Took Me 15 Years to See It Was the Point.",date:"2026-10-19",excerpt:"Having many interests doesn't mean you're lost. It means you have many doors. An essay by YEKTA.",cover:{n:"00",w:1600,h:640,alt:"I have too many interests. An essay by YEKTA"},intro:`I paint.
I spent 15 years as an art director in advertising.
I build interactive art.
I vibe code my own tools.
I turn images into sound.

For a long time, that list made me feel like a failure.

Everyone around me seemed to have one thing, and I had five half open doors.
Here's what I wish someone had told me earlier.`,sections:[{n:"01",ih:640,h:"1. The graveyard of beginnings",alt:"Short vertical lines of different heights, one of them red",t:`You wake up sure of who you want to be.
By noon, something else has caught your eye.
By midnight, you're lying in bed with five future versions of yourself and no idea which one to feed.

It doesn't feel like you lack potential.
It feels like you have too much of it, and nowhere to put it.

Most people call this a discipline problem.
I don't think it is.

It's a curiosity management problem.`},{n:"02",ih:640,h:"2. Wide is not enough",alt:"A single long horizontal line",t:`Here's the trap, and I fell into it more than once.

Two weeks of one thing. A month of another. Then on to the next shiny door.

You end up great at dinner and useless at the desk.
Wide, but with nothing underneath you.

Breadth without depth is just a long list of first chapters.`},{n:"03",ih:640,h:"3. Depth lives in the boring middle",alt:"A vertical line fading in the middle, ending in a red point",t:`Every skill I trust today was built in the part nobody posts about.

Advertising taught me composition under brutal deadlines.
Painting taught me patience with a surface that refuses you.

None of that came from the exciting first week.
It came from the dull middle, the stretch where most beginnings quietly die.

If you leave before the middle, you never really arrived.`},{n:"04",ih:640,h:"4. Be an M, not an I",alt:"A single line beside the letter M with a red line between its pillars",t:`We're told to become an “I”: one deep pillar, one expertise, forever.
The world needs those people.

There's another shape, though: the M. Two or more deep pillars, joined at the top.

The magic isn't inside either pillar.
It's in the space between them.`},{n:"05",ih:640,h:"5. What happens in that space",alt:"Two pillars joined by a red zigzag",t:`Fifteen years of reading audiences in advertising changed how I compose a painting.

Painting changed how I build a website. My site is a single red thread moving through black, closer to a brushstroke than to a layout.

I never planned that.
It happened because both pillars were deep enough to have something to give.`},{n:"06",ih:640,h:"6. When code met the canvas",alt:"A small cube before a wall with a red triangular hole",t:`Then vibe coding entered my studio, and paintings stopped sitting still.

They loop.
They listen.
They crack and answer back.

My newest piece, Futility, is a figure pushing a cube at a triangular hole in a wall. The wall cracks and falls. A new one appears behind it, the same as the last. Forever.

A painter alone couldn't have made it, and neither could a coder alone.
It exists only in the gap between the two.`},{n:"07",ih:640,h:"7. Choose a season, not a life",alt:"A broken circle, partly red",t:`“What should I do with my life?” freezes everyone.

Ask a smaller question:
“What will I get genuinely good at in the next six months?”

A season is small enough to commit to.
You go deep enough to stop googling the basics.
Then you decide, on purpose, where the next season goes.`},{n:"08",ih:640,h:"8. Quitting vs. leaving",alt:"A closed door beside an open door with a red inside",t:`There are two ways out of anything.

Quitting because it got hard.
Leaving because you learned what you came for.

From the outside they look identical.
They are opposites.

The test is simple: did you build something before you left?`},{n:"09",ih:640,h:"9. “Not now” is not “never”",alt:"A red sprout rising from scattered seeds",t:`Ideas that don't belong to this season will keep arriving.

I used to hold them all in my head, and it left no room to work.

Now I write them down and let them wait.
Some come back years later, at exactly the moment a new piece needs them.

Not every interest has to become an identity. Some exist only to feed the others.`},{n:"10",ih:640,h:"10. Discipline and curiosity are not enemies",alt:"A straight line crossed by a red wave",t:`Discipline decides what gets my attention today.
Curiosity decides what might deserve it tomorrow.

You don't have to choose between them.`},{n:"11",ih:640,h:"Many doors",alt:"Five doors joined by one red line",t:`Having many interests doesn't mean you're lost.
It means you have many doors.

You don't open them all today.
You open one, walk all the way through, and trust that the rooms connect.

Which door are you walking through this season?`}],sign:"YEKTA."},{slug:"futility",title:"Futility: A Painting That Pushes Back",date:"2026-10-18",excerpt:"An interactive painting: a man pushes a block against a wall, five blows bring it down, and behind it stands the same wall.",cover:{n:"00",w:1600,h:640,alt:"YEKTA, Futility. Detail of the kneeling man pushing the block"},intro:"A man kneels in a bare room with his hand on a small block. In front of him is a wall, and at its base a narrow triangular hole. He pushes. The block strikes the wall. A crack opens. He pushes again. On the fifth blow the wall comes down, and behind it stands the same wall, whole, with the same small hole at its foot. He looks up. Then he lowers his head and puts his hand back on the block.",sections:[{n:"01",ih:1195,alt:"YEKTA, Futility. Interactive painting by Hossein Yektapour"},{n:"02",ih:1280,h:"The painting",alt:"Futility, painted detail of the figure",t:"Futility began as a painting, made by hand in thick, restless strokes. The palette is dust and skin: grey plaster, raw umber, the pink of a body that has worked too long. The only saturated colour is a thin red cord running across the floor toward the hole. I wanted the man to look heavy and exhausted, and the room to look like it was built to outlast him."},{n:"03",ih:1195,h:"Eighteen layers",alt:"Futility taken apart into eighteen painted layers",t:"To make the painting move, I took it apart. The figure was repainted as separate pieces: head, torso, back, hip, each thigh and shin, each arm in two parts, the block, the wall and the shadows, eighteen layers in all. Every hidden surface was painted through, so that when a limb moves you never see a hole behind it. When the layers are stacked, the original painting is there exactly as it was."},{n:"04",ih:1195,h:"The rig",alt:"The control points and mesh inside the figure of Futility",t:"No bone in this piece cuts the paint. Thirty six control points sit inside the body, and the paint is stretched between them on a fine mesh, the way skin moves over muscle. The feet and the back knee are pinned to the floor. The hips lead the push, the back follows, the shoulder drops and the arm drives the block forward. The head does not wobble. It is carried by the neck and bows slightly into the effort."},{n:"05",ih:1195,h:"Five blows",alt:"Cracks spreading from the triangular hole in the wall",t:"The wall keeps count. The first blow opens two cracks at the tip of the triangular hole. The second carries them a little further. By the third they reach a third of the way up the wall, and by the fourth, halfway. The cracks run in short straight lines and sudden turns, the way plaster actually breaks."},{n:"06",ih:1195,h:"The collapse",alt:"The wall breaking into falling slabs",t:"On the fifth blow the wall gives way. It breaks along the lines the cracks have drawn, and the pieces fall as real slabs, with thickness, weight and spin. The lowest ones go first. They hit the floor, tip over, slide and settle in their own dust. Behind them is the same wall."},{n:"07",ih:1195,h:"Your touch",alt:"A touch on the figure starting the push",t:"The piece only moves when you touch it. Touch the man or the block and he pushes. Touch again and he pushes again. Nothing you do changes the outcome: five blows, a collapse, the same wall. The work is complete only when someone keeps touching it, knowing exactly what will happen."},{n:"08",ih:1195,alt:"The same wall standing again behind the fallen slabs",t:"Futility · interactive painting by YEKTA. Edition 1/1 · Minting Monday, 19 October 2026 on OBJKT · Tezos."}],sign:"YEKTA"},{slug:"an-image-listened-to",title:"An Image, Listened To",date:"2026-10-13",excerpt:"An interactive work that takes any image and turns it into sound and film, by looking at it the way a person does.",cover:{n:"00",w:2250,h:900,alt:"A sphere of white particles beside the title An Image, Listened To"},intro:"An Image, Listened To is an interactive work that takes any image and turns it into sound and film. You touch a sphere of nine thousand particles, give it a picture, and the work listens to it: not by scanning it line by line, but by looking at it the way a person does. Every sound you hear has an address in the image, and the same image will always become the same piece.",sections:[{n:"01",h:"Looking, not scanning",alt:"A painting with the simulated gaze path drawn over it: fixations and the saccades between them",t:"Most image to sound methods read a picture like a score, left to right at a constant speed. This work builds a model of attention instead. A saliency map estimates where the eye is drawn; between ten and twenty four fixations, depending on how much detail the image holds, are chosen in the order a viewer would find them, and the eye travels between them in saccades. How long it rests on each point depends on how strongly that point holds attention. That path is the time structure of the piece."},{n:"02",h:"From pixel to sound",alt:"Diagram of how image features map to sound",t:"Everything in the image has a voice. Height becomes pitch, in a scale and root chosen by the image's dominant colour and light. Brightness becomes loudness, and darkness becomes silence. Edges shape the roughness and the articulation of each sound; the direction of lines turns into rising or falling melody; repeating textures pulse and grainy ones crackle. Sharp, focused areas sound close and dry, blurred ones distant and echoed. Even symmetry and proportions are heard, as mirroring and as the width of the stereo field."},{n:"03",h:"Eight digital voices",alt:"The colour wheel divided into eight digital synthesis families",t:"Colour chooses how each sound is made. Every hue belongs to one of eight digital synthesis families: FM, wavefolding, pulse width, phase distortion, granular, additive sweep, bit reduction, and one built from the pixel's own 24 bits, turned into an on/off rhythm. Saturation decides how much of that voice you hear; grey stays a pure tone. Nothing imitates an acoustic instrument: every sound is made by a machine, from the picture."},{n:"04",h:"Four ways of listening",alt:"Four kinds of images and the four ways they are heard",t:"The image also chooses how it is heard, by how much of it is calm. Continuous texture becomes micropolyphonic clusters of sustained, slightly detuned voices. Dense, tangled forms become stochastic clouds of short gliding grains. Distinct subjects on a quiet ground become pointillist points of tone. And a mostly empty image lets chance operations in. The gaze always sets the timing; only the way each moment sounds changes."},{n:"05",h:"The space between",alt:"The path of the eye between two fixations and what it crosses",t:"Between two fixations the eye moves, and the piece listens to what it crosses. Smooth areas become filtered noise, like air; edges become transient clicks; abrupt changes of light become a quantised digital grit. There are no pitched glides here, and the movement always sits beneath the fixations, measured against them in every piece."},{n:"06",h:"The film",alt:"A frame of the film: an inverting lens on the gaze path and a particle equaliser below",t:"The second result is a film of the image being heard. A soft inverting lens travels the exact gaze path, turning the colours beneath it into their negative, while points of light mark each sound where it came from. Below, a particle equaliser of three braided strands follows the music, low frequencies on the left and high on the right."},{n:"07",h:"No words. Just the sphere.",alt:"The particle sphere dividing into two smaller spheres",t:"There is no text anywhere in the work. Touch the sphere, choose an image, and a thin ring follows the real progress. When the work is done, the sphere divides into two smaller spheres: one plays the sound, and as it plays, its particles open and close with the music; the other opens the film. A small point between them brings everything back together."},{n:"08",h:"Same image. Same piece.",alt:"The same image producing the same waveform twice",t:"The work is deterministic. Every sample of the sound is computed with basic arithmetic that every computer performs identically, and its seed comes from the image's pixels themselves, not from the file. I tested it in two different JavaScript engines, and the audio matched to the last bit. Give it the same image tomorrow, or in ten years, and you will hear the same piece."},{n:"09",h:"The edition",alt:"Closing image of An Image, Listened To",t:"The edition on Networked is the play edition: the sound and the film play inside the work, in your browser, with nothing uploaded anywhere. It is a single self contained HTML file with no outside dependencies, made to last. A download edition will follow on my website. Bring it an image you love, and listen to what was already there."}],sign:"YEKTA"}],Dn=["every-wall-is-a-floor","bearer","docile-body","checkmeme","drained-flesh","globus-sensation","futility","an-image-listened-to"];un.sort((e,t)=>(Dn.includes(e.slug)?Dn.indexOf(e.slug):99)-(Dn.includes(t.slug)?Dn.indexOf(t.slug):99));const fa=[{slug:"yekta-sitter",title:"Yekta Sitter",kind:"Free tool",img:"img/tools/yekta-sitter-cover",w:960,h:1200,desc:"A 3D sitter for painters. Pose a fully rigged figure, shape its face and hair, light it like a studio, and study it as gesture, skeleton, planes and values. Free, runs in your browser."},{slug:"checkmeme-meme-maker",title:"CHECKMEME Meme Maker",kind:"Free tool",img:"img/tools/checkmeme-meme-maker-cover2",w:960,h:1200,desc:"Make your own CHECKMEME meme. Pick one or two characters from the painting, write their lines, and download a PNG or an animated GIF. Free, runs in your browser."}],ya={doors:{listen:"the-red-thread/1"},yekta:{listen:"the-red-thread/2"},"inner-self":{listen:"the-red-thread/8"},"every-wall-is-a-floor":{read:"every-wall-is-a-floor",listen:"the-red-thread/3"},bearer:{read:"bearer",play:"bearer",listen:"late-hours/2"},"docile-body":{read:"docile-body",listen:"late-hours/5"},"drained-flesh":{read:"drained-flesh",listen:"the-red-thread/6"},futility:{read:"futility",play:"futility",listen:"late-hours/6"},"s-knot":{read:"an-image-listened-to",play:"an-image-listened-to",listen:"late-hours/3"},undestined:{listen:"late-hours/7"},vertigo:{listen:"late-hours/4"},dilemma:{listen:"late-hours/1"},ameretat:{read:"ameretat"}},wa={n:5600,wr:[.03912608325481415,.0557754710316658,.009157166816294193],par:[-1,0,1,2,3,0,5,6,7,8,0,10,11,12,13,0,15,16,17,18,0,20,21,22,23],lrel:[[1,0,0,0,0,1,0,0,0,0,1,0],[-.073305,-.851805,.518704,-.028029,.862242,.20723,.462163,-.019158,-.501164,.481128,.719271,-.035958],[.974089,.153537,-.166061,-165e-6,-.179231,.971874,-.152767,88e-6,.137935,.178572,.974211,-.032512],[.978189,-.160037,.132417,-145e-6,.174632,.978794,-.107081,66e-6,-.112472,.12787,.985393,-.033793],[.999854,.007952,.015114,-15e-5,-.007941,.999968,-784e-6,31e-6,-.01512,664e-6,.999885,-.014863],[.991248,-.042445,.125,-.010163,.041352,.99908,.011329,-.007064,-.125366,-.006061,.992092,-.029213],[.990171,-.009101,-.139566,-.005843,.021604,.995856,.088337,676e-6,.138184,-.090484,.986265,-.060543],[.997836,.056998,-.032795,738e-6,-.057003,.998374,766e-6,971e-6,.032785,.001105,.999462,-.045331],[.998269,.024635,-.053399,77e-6,-.032183,.98884,-.14546,23e-6,.04922,.146927,.987922,-.024303],[.999757,.001257,-.021997,69e-6,-.00124,.999999,804e-6,-17e-6,.021998,-776e-6,.999758,-.011583],[.992444,.114156,.044989,-.003427,-.114684,.993358,.009321,-.006054,-.043626,-.01441,.998944,-.029106],[.984625,-.085763,-.152181,.004014,.098855,.991829,.08064,.004583,.144022,-.094444,.985057,-.062365],[.998967,.020617,-.040498,-219e-6,-.021038,.999729,-.009996,526e-6,.040281,.010838,.99913,-.046884],[.997445,.071258,.00515,-756e-6,-.069094,.980467,-.184148,-116e-6,-.018172,.183321,.982885,-.027539],[.999912,.00511,.012263,-7e-5,-.005142,.999983,.002569,-49e-6,-.012249,-.002631,.999921,-.012203],[.959179,.251851,-.12863,.008098,-.248733,.967745,.040028,-.006054,.134562,-.0064,.990885,-.026991],[.981876,-.148551,-.117696,.001339,.155071,.986723,.048277,.002269,.108962,-.065654,.991876,-.058401],[.996858,.068451,-.039841,-573e-6,-.068223,.997645,.00704,558e-6,.040229,-.004299,.999181,-.04286],[.996032,.012524,.088113,-66e-5,-.008381,.998849,-.047233,-34e-6,-.088603,.046307,.99499,-.026565],[.999975,.007016,988e-6,64e-6,-.007019,.999969,.003598,23e-6,-963e-6,-.003605,.999993,-.011939],[.876221,.412676,-.248866,.022999,-.398766,.910858,.106412,-.00942,.270595,.005999,.962675,-.034074],[.982035,-.187652,.019864,.001491,.186528,.981264,.048256,846e-6,-.028547,-.043684,.998638,-.041791],[.991568,.075139,-.105582,-118e-6,-.078717,.996441,-.03014,485e-6,.102941,.038197,.993954,-.034577],[.995084,-657e-6,.099031,176e-6,.005219,.998936,-.045819,-42e-6,-.098896,.046111,.994029,-.020311],[.998294,.00376,-.058267,114e-6,-.003681,.999992,.001458,2e-6,.058272,-.001241,.9983,-.011908]],ib:[[0,0,1,-.009157,1,-0,-0,-.039126,0,1,-0,-.055775],[.862242,-.501164,-.073305,-.008669,.20723,.481128,-.851805,-.029747,.462164,.719271,.518704,-.013694],[.866507,-.475199,.152811,-341e-6,.416316,.51909,-.746476,-.026941,.275402,.710445,.647628,.024303],[.889335,-.45409,-.05372,-.011443,.30403,.674976,-.67229,-.018975,.34154,.581558,.738337,.060113],[.881626,-.468177,-.059537,-.012274,.311319,.671729,-.672205,-.019045,.354704,.574099,.737967,.074812],[.041352,-.125366,.991249,.003001,.99908,-.006061,-.042445,-.031914,.011329,.992092,.125,-.02659],[.064096,.012827,.997861,.012744,.993539,-.094663,-.062601,-.035608,.093658,.995427,-.018811,.029373],[.010392,.05083,.998653,.016514,.99568,-.092679,-.005644,-.035752,.092267,.994398,-.051574,.074242],[-.017128,.102669,.994568,.02241,.998381,.055712,.011443,-.020492,-.054234,.993154,-.103457,.101681],[-.019555,.124422,.992037,.024853,.998401,.05507,.012773,-.020534,-.053042,.9907,-.1253,.112729],[-.114683,-.043626,.992444,-73e-5,.993358,-.014411,.114156,-.033122,.009321,.998944,.044989,-.027207],[-.013379,.09949,.994949,-.003335,.994197,-.104896,.023858,-.040311,.106739,.989494,-.097509,.032314],[-.029982,.141451,.989491,936e-6,.994808,-.092092,.043308,-.040032,.097251,.985652,-.137956,.079664],[-.100408,.129542,.986477,.002498,.991068,.100477,.087681,-.019362,-.08776,.98647,-.138474,.112727],[-.10442,.11693,.987635,.001137,.99077,.098542,.093085,-.019629,-.086439,.988239,-.126141,.124902],[-.248733,.134563,.95918,-.012198,.967745,-.0064,.251851,-.036167,.040028,.990884,-.12863,-.027627],[-.089793,.2391,.966834,-.015898,.989217,-.091359,.114466,-.037935,.115698,.966688,-.228318,.030262],[-.152345,.283471,.946803,-.009709,.980244,-.078934,.181358,-.039765,.126145,.955727,-.265846,.073402],[-.171133,.198327,.96508,-.017538,.983049,-.031036,.180697,-.03517,.065789,.979644,-.189654,.100546],[-.178092,.197597,.96397,-.017463,.981581,-.033175,.188146,-.035721,.069157,.979722,-.188049,.11234],[-.398766,.270595,.876222,-.022202,.910858,.005999,.412676,-.040458,.106412,.962675,-.248866,-.016051],[-.224739,.239371,.94456,-.031706,.963973,-.086945,.251391,-.037208,.1423,.967028,-.211207,.023241],[-.284077,.343743,.895065,-.022403,.949091,-.031711,.313402,-.037724,.136114,.938528,-.317235,.06194],[-.291188,.249072,.923674,-.030799,.954544,.011373,.297853,-.033835,.063682,.968418,-.241061,.08125],[-.290494,.305037,.906954,-.025307,.953363,.011108,.301623,-.034068,.081932,.952276,-.294037,.094751]],wb0:[0,1,0,.039126,0,-0,1,.055775,1,-0,-0,.009157],hm:[0,0,10.869565,-.099534,0,-10.869565,0,.606255,10.869565,0,0,-.425284]};var Xo="1.3.26";function Ei(e,t,n){return Math.max(e,Math.min(t,n))}function ba(e,t,n){return(1-n)*e+n*t}function ka(e,t,n,i){return ba(e,t,1-Math.exp(-n*i))}function va(e,t){return(e%t+t)%t}var Aa=class{constructor(){B(this,"isRunning",!1);B(this,"value",0);B(this,"from",0);B(this,"to",0);B(this,"currentTime",0);B(this,"lerp");B(this,"duration");B(this,"easing");B(this,"onUpdate")}advance(e){var n;if(!this.isRunning)return;let t=!1;if(this.duration&&this.easing){this.currentTime+=e;const i=Ei(0,this.currentTime/this.duration,1);t=i>=1;const o=t?1:this.easing(i);this.value=this.from+(this.to-this.from)*o}else this.lerp?(this.value=ka(this.value,this.to,this.lerp*60,e),Math.round(this.value)===Math.round(this.to)&&(this.value=this.to,t=!0)):(this.value=this.to,t=!0);t&&this.stop(),(n=this.onUpdate)==null||n.call(this,this.value,t)}stop(){this.isRunning=!1}fromTo(e,t,{lerp:n,duration:i,easing:o,onStart:a,onUpdate:s}){this.from=this.value=e,this.to=t,this.lerp=n,this.duration=i,this.easing=o,this.currentTime=0,this.isRunning=!0,a==null||a(),this.onUpdate=s}};function Ta(e,t){let n;return function(...i){clearTimeout(n),n=setTimeout(()=>{n=void 0,e.apply(this,i)},t)}}var Ia=class{constructor(e,t,{autoResize:n=!0,debounce:i=250}={}){B(this,"width",0);B(this,"height",0);B(this,"scrollHeight",0);B(this,"scrollWidth",0);B(this,"debouncedResize");B(this,"wrapperResizeObserver");B(this,"contentResizeObserver");B(this,"resize",()=>{this.onWrapperResize(),this.onContentResize()});B(this,"onWrapperResize",()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)});B(this,"onContentResize",()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)});this.wrapper=e,this.content=t,n&&(this.debouncedResize=Ta(this.resize,i),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){var e,t;(e=this.wrapperResizeObserver)==null||e.disconnect(),(t=this.contentResizeObserver)==null||t.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize)}get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},xi=class{constructor(){B(this,"events",{})}emit(e,...t){var i;const n=this.events[e]||[];for(let o=0,a=n.length;o<a;o++)(i=n[o])==null||i.call(n,...t)}on(e,t){return this.events[e]?this.events[e].push(t):this.events[e]=[t],()=>{var n;this.events[e]=(n=this.events[e])==null?void 0:n.filter(i=>t!==i)}}off(e,t){var n;this.events[e]=(n=this.events[e])==null?void 0:n.filter(i=>t!==i)}destroy(){this.events={}}};const Ea=100/6,vt={passive:!1};function Vo(e,t){return e===1?Ea:e===2?t:1}var xa=class{constructor(e,t={wheelMultiplier:1,touchMultiplier:1}){B(this,"touchStart",{x:0,y:0});B(this,"lastDelta",{x:0,y:0});B(this,"window",{width:0,height:0});B(this,"emitter",new xi);B(this,"onTouchStart",e=>{const{clientX:t,clientY:n}=e.targetTouches?e.targetTouches[0]:e;this.touchStart.x=t,this.touchStart.y=n,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:e})});B(this,"onTouchMove",e=>{const{clientX:t,clientY:n}=e.targetTouches?e.targetTouches[0]:e,i=-(t-this.touchStart.x)*this.options.touchMultiplier,o=-(n-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=t,this.touchStart.y=n,this.lastDelta={x:i,y:o},this.emitter.emit("scroll",{deltaX:i,deltaY:o,event:e})});B(this,"onTouchEnd",e=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:e})});B(this,"onWheel",e=>{let{deltaX:t,deltaY:n,deltaMode:i}=e;const o=Vo(i,this.window.width),a=Vo(i,this.window.height);t*=o,n*=a,t*=this.options.wheelMultiplier,n*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:t,deltaY:n,event:e})});B(this,"onWindowResize",()=>{this.window={width:window.innerWidth,height:window.innerHeight}});this.element=e,this.options=t,window.addEventListener("resize",this.onWindowResize),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,vt),this.element.addEventListener("touchstart",this.onTouchStart,vt),this.element.addEventListener("touchmove",this.onTouchMove,vt),this.element.addEventListener("touchend",this.onTouchEnd,vt)}on(e,t){return this.emitter.on(e,t)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize),this.element.removeEventListener("wheel",this.onWheel,vt),this.element.removeEventListener("touchstart",this.onTouchStart,vt),this.element.removeEventListener("touchmove",this.onTouchMove,vt),this.element.removeEventListener("touchend",this.onTouchEnd,vt)}};const _o=e=>Math.min(1,1.001-2**(-10*e));var Ma=class{constructor({wrapper:e=window,content:t=document.documentElement,eventsTarget:n=e,smoothWheel:i=!0,syncTouch:o=!1,syncTouchLerp:a=.075,touchInertiaExponent:s=1.7,duration:r,easing:l,lerp:c=.1,infinite:d=!1,orientation:g="vertical",gestureOrientation:p=g==="horizontal"?"both":"vertical",touchMultiplier:k=1,wheelMultiplier:y=1,autoResize:f=!0,prevent:v,virtualScroll:A,overscroll:F=!0,autoRaf:L=!1,anchors:ae=!1,autoToggle:le=!1,allowNestedScroll:Z=!1,__experimental__naiveDimensions:w=!1,naiveDimensions:Q=w,stopInertiaOnNavigate:K=!1,respectReducedMotion:q=!0}={}){B(this,"_isScrolling",!1);B(this,"_isStopped",!1);B(this,"_isLocked",!1);B(this,"_preventNextNativeScrollEvent",!1);B(this,"_resetVelocityTimeout",null);B(this,"_rafId",null);B(this,"_isDraggingSelection",!1);B(this,"reducedMotionMediaQuery",window.matchMedia("(prefers-reduced-motion: reduce)"));B(this,"isTouching");B(this,"isIos");B(this,"time",0);B(this,"userData",{});B(this,"lastVelocity",0);B(this,"velocity",0);B(this,"direction",0);B(this,"options");B(this,"targetScroll");B(this,"animatedScroll");B(this,"animate",new Aa);B(this,"emitter",new xi);B(this,"dimensions");B(this,"virtualScroll");B(this,"onScrollEnd",e=>{e instanceof CustomEvent||(this.isScrolling==="smooth"||this.isScrolling===!1)&&e.stopPropagation()});B(this,"dispatchScrollendEvent",()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))});B(this,"onTransitionEnd",e=>{var t;(t=e.propertyName)!=null&&t.includes("overflow")&&e.target===this.rootElement&&this.checkOverflow()});B(this,"onClick",e=>{const t=e.composedPath().filter(i=>i instanceof HTMLAnchorElement&&i.href).map(i=>new URL(i.href)),n=new URL(window.location.href);if(this.options.anchors){const i=t.find(o=>n.host===o.host&&n.pathname===o.pathname&&o.hash);if(i){const o=typeof this.options.anchors=="object"&&this.options.anchors?this.options.anchors:void 0,a=decodeURIComponent(i.hash);this.scrollTo(a,o);return}}if(this.options.stopInertiaOnNavigate&&t.some(i=>n.host===i.host&&n.pathname!==i.pathname)){this.reset();return}});B(this,"onPointerDown",e=>{e.button===1&&this.reset()});B(this,"onVirtualScroll",e=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(e)===!1)return;const{deltaX:t,deltaY:n,event:i}=e;if(this.emitter.emit("virtual-scroll",{deltaX:t,deltaY:n,event:i}),i.ctrlKey||i.lenisStopPropagation)return;const o=i.type.includes("touch"),a=i.type.includes("wheel");if(o&&this.isIos&&(i.type==="touchstart"&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(i)),this._isDraggingSelection)){i.type==="touchend"&&(this._isDraggingSelection=!1);return}this.isTouching=i.type==="touchstart"||i.type==="touchmove";const s=t===0&&n===0;if(this.options.syncTouch&&o&&i.type==="touchstart"&&s&&!this.isStopped&&!this.isLocked){this.reset();return}const r=this.options.gestureOrientation==="vertical"&&n===0||this.options.gestureOrientation==="horizontal"&&t===0;if(s||r)return;let l=i.composedPath();l=l.slice(0,l.indexOf(this.rootElement));const c=this.options.prevent,d=Math.abs(t)>=Math.abs(n)?"horizontal":"vertical";if(l.find(y=>{var f,v,A,F,L;return y instanceof HTMLElement&&(typeof c=="function"&&(c==null?void 0:c(y))||((f=y.hasAttribute)==null?void 0:f.call(y,"data-lenis-prevent"))||d==="vertical"&&((v=y.hasAttribute)==null?void 0:v.call(y,"data-lenis-prevent-vertical"))||d==="horizontal"&&((A=y.hasAttribute)==null?void 0:A.call(y,"data-lenis-prevent-horizontal"))||o&&((F=y.hasAttribute)==null?void 0:F.call(y,"data-lenis-prevent-touch"))||a&&((L=y.hasAttribute)==null?void 0:L.call(y,"data-lenis-prevent-wheel"))||this.options.allowNestedScroll&&this.hasNestedScroll(y,{deltaX:t,deltaY:n}))}))return;if(this.isStopped||this.isLocked){i.cancelable&&i.preventDefault();return}if(!(this.options.syncTouch&&o||this.options.smoothWheel&&a)){this.isScrolling="native",this.animate.stop(),i.lenisStopPropagation=!0;return}let g=n;this.options.gestureOrientation==="both"?g=Math.abs(n)>Math.abs(t)?n:t:this.options.gestureOrientation==="horizontal"&&(g=t),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&n>0||this.animatedScroll===this.limit&&n<0))&&(i.lenisStopPropagation=!0),i.cancelable&&i.preventDefault();const p=o&&this.options.syncTouch,k=o&&i.type==="touchend";k&&(g=Math.sign(g)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+g,{programmatic:!1,...p?{lerp:k?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})});B(this,"onNativeScroll",()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){const e=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-e,this.direction=Math.sign(this.animatedScroll-e),this.isStopped||(this.isScrolling="native"),this.emit(),this.velocity!==0&&(this._resetVelocityTimeout=setTimeout(()=>{this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()},400))}});B(this,"raf",e=>{const t=e-(this.time||e);this.time=e,this.animate.advance(t*.001),this.options.autoRaf&&(this._rafId=requestAnimationFrame(this.raf))});window.lenisVersion=Xo,window.lenis||(window.lenis={}),window.lenis.version=Xo,g==="horizontal"&&(window.lenis.horizontal=!0),o===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),(!e||e===document.documentElement)&&(e=window),typeof r=="number"&&typeof l!="function"?l=_o:typeof l=="function"&&typeof r!="number"&&(r=1),this.options={wrapper:e,content:t,eventsTarget:n,smoothWheel:i,syncTouch:o,syncTouchLerp:a,touchInertiaExponent:s,duration:r,easing:l,lerp:c,infinite:d,gestureOrientation:p,orientation:g,touchMultiplier:k,wheelMultiplier:y,autoResize:f,prevent:v,virtualScroll:A,overscroll:F,autoRaf:L,anchors:ae,autoToggle:le,allowNestedScroll:Z,naiveDimensions:Q,stopInertiaOnNavigate:K,respectReducedMotion:q},this.dimensions=new Ia(e,t,{autoResize:f}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener("click",this.onClick),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown),this.virtualScroll=new xa(n,{touchMultiplier:k,wheelMultiplier:y}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener("transitionend",this.onTransitionEnd)),this.options.autoRaf&&(this._rafId=requestAnimationFrame(this.raf))}destroy(){this.emitter.destroy(),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener("click",this.onClick),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(e,t){return this.emitter.on(e,t)}off(e,t){return this.emitter.off(e,t)}get overflow(){const e=this.isHorizontal?"overflow-x":"overflow-y";return getComputedStyle(this.rootElement)[e]}checkOverflow(){["hidden","clip"].includes(this.overflow)?this.internalStop():this.internalStart()}setScroll(e){this.isHorizontal?this.options.wrapper.scrollTo({left:e,behavior:"instant"}):this.options.wrapper.scrollTo({top:e,behavior:"instant"})}isTouchOnSelectionHandle(e){var c;const t=window.getSelection();if(!t||t.isCollapsed||t.rangeCount===0)return!1;const n=(c=e.targetTouches[0])!=null?c:e.changedTouches[0];if(!n)return!1;const i=t.getRangeAt(0).getClientRects();if(i.length===0)return!1;const o=i[0],a=i[i.length-1],s=40,r=Math.hypot(n.clientX-o.left,n.clientY-o.top)<=s,l=Math.hypot(n.clientX-a.right,n.clientY-a.bottom)<=s;return r||l}resize(){this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}reset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}start(){if(this.isStopped){if(this.options.autoToggle){this.rootElement.style.removeProperty("overflow");return}this.internalStart()}}internalStart(){this.isStopped&&(this.reset(),this.isStopped=!1,this.emit())}stop(){if(!this.isStopped){if(this.options.autoToggle){this.rootElement.style.setProperty("overflow","clip");return}this.internalStop()}}internalStop(){this.isStopped||(this.reset(),this.isStopped=!0,this.emit())}scrollTo(e,{offset:t=0,immediate:n=!1,lock:i=!1,programmatic:o=!0,lerp:a=o?this.options.lerp:void 0,duration:s=o?this.options.duration:void 0,easing:r=o?this.options.easing:void 0,onStart:l,onComplete:c,force:d=!1,userData:g}={}){if(this.prefersReducedMotion&&(o?n=!0:(a=1,s=void 0,r=void 0)),(this.isStopped||this.isLocked)&&!d)return;let p=e,k=t;if(typeof p=="string"&&["top","left","start","#"].includes(p))p=0;else if(typeof p=="string"&&["bottom","right","end"].includes(p))p=this.limit;else{let y=null;if(typeof p=="string"?(y=p.startsWith("#")?document.getElementById(p.slice(1)):document.querySelector(p),y||(p==="#top"?p=0:console.warn("Lenis: Target not found",p))):p instanceof HTMLElement&&(p!=null&&p.nodeType)&&(y=p),y){if(this.options.wrapper!==window){const ae=this.rootElement.getBoundingClientRect();k-=this.isHorizontal?ae.left:ae.top}const f=y.getBoundingClientRect(),v=getComputedStyle(y),A=this.isHorizontal?Number.parseFloat(v.scrollMarginLeft):Number.parseFloat(v.scrollMarginTop),F=getComputedStyle(this.rootElement),L=this.isHorizontal?Number.parseFloat(F.scrollPaddingLeft):Number.parseFloat(F.scrollPaddingTop);p=(this.isHorizontal?f.left:f.top)+this.animatedScroll-(Number.isNaN(A)?0:A)-(Number.isNaN(L)?0:L)}}if(typeof p=="number"){if(p+=k,this.options.infinite){if(o){this.targetScroll=this.animatedScroll=this.scroll;const y=p-this.animatedScroll;y>this.limit/2?p-=this.limit:y<-this.limit/2&&(p+=this.limit)}}else p=Ei(0,p,this.limit);if(p===this.targetScroll){l==null||l(this),c==null||c(this);return}if(this.userData=g!=null?g:{},n){this.animatedScroll=this.targetScroll=p,this.setScroll(this.scroll),this.reset(),this.preventNextNativeScrollEvent(),this.emit(),c==null||c(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}o||(this.targetScroll=p),typeof s=="number"&&typeof r!="function"?r=_o:typeof r=="function"&&typeof s!="number"&&(s=1),this.animate.fromTo(this.animatedScroll,p,{duration:s,easing:r,lerp:a,onStart:()=>{i&&(this.isLocked=!0),this.isScrolling="smooth",l==null||l(this)},onUpdate:(y,f)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=y-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=y,this.setScroll(this.scroll),o&&(this.targetScroll=y),f||this.emit(),f&&(this.reset(),this.emit(),c==null||c(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}})}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}hasNestedScroll(e,{deltaX:t,deltaY:n}){var Z;const i=Date.now();e._lenis||(e._lenis={});const o=e._lenis;let a,s,r,l,c,d,g,p,k,y;if(i-((Z=o.time)!=null?Z:0)>2e3){o.time=Date.now();const w=window.getComputedStyle(e);if(o.computedStyle=w,a=["auto","overlay","scroll"].includes(w.overflowX),s=["auto","overlay","scroll"].includes(w.overflowY),c=["auto"].includes(w.overscrollBehaviorX),d=["auto"].includes(w.overscrollBehaviorY),o.hasOverflowX=a,o.hasOverflowY=s,!(a||s))return!1;g=e.scrollWidth,p=e.scrollHeight,k=e.clientWidth,y=e.clientHeight,r=g>k,l=p>y,o.isScrollableX=r,o.isScrollableY=l,o.scrollWidth=g,o.scrollHeight=p,o.clientWidth=k,o.clientHeight=y,o.hasOverscrollBehaviorX=c,o.hasOverscrollBehaviorY=d}else r=o.isScrollableX,l=o.isScrollableY,a=o.hasOverflowX,s=o.hasOverflowY,g=o.scrollWidth,p=o.scrollHeight,k=o.clientWidth,y=o.clientHeight,c=o.hasOverscrollBehaviorX,d=o.hasOverscrollBehaviorY;if(!(a&&r||s&&l))return!1;const f=Math.abs(t)>=Math.abs(n)?"horizontal":"vertical";let v,A,F,L,ae,le;if(f==="horizontal")v=Math.round(e.scrollLeft),A=g-k,F=t,L=a,ae=r,le=c;else if(f==="vertical")v=Math.round(e.scrollTop),A=p-y,F=n,L=s,ae=l,le=d;else return!1;return!le&&(v>=A||v<=0)?!0:(F>0?v<A:v>0)&&L&&ae}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){var t,n;const e=this.options.wrapper;return this.isHorizontal?(t=e.scrollX)!=null?t:e.scrollLeft:(n=e.scrollY)!=null?n:e.scrollTop}get scroll(){return this.options.infinite?va(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(e){this._isScrolling!==e&&(this._isScrolling=e,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(e){this._isStopped!==e&&(this._isStopped=e,this.updateClassName())}get isLocked(){return this._isLocked}set isLocked(e){this._isLocked!==e&&(this._isLocked=e,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let e="lenis";return this.options.autoToggle&&(e+=" lenis-autoToggle"),this.isStopped&&(e+=" lenis-stopped"),this.isLocked&&(e+=" lenis-locked"),this.isScrolling&&(e+=" lenis-scrolling"),this.isScrolling==="smooth"&&(e+=" lenis-smooth"),e}updateClassName(){this.cleanUpClassName(),this.className.split(" ").forEach(e=>{this.rootElement.classList.add(e)})}cleanUpClassName(){for(const e of Array.from(this.rootElement.classList))(e==="lenis"||e.startsWith("lenis-"))&&this.rootElement.classList.remove(e)}};const we=document.documentElement,S=(e,t=document)=>t.querySelector(e),kt=(e,t=document)=>Array.from(t.querySelectorAll(e)),Be=(e,t,n)=>e<t?t:e>n?n:e,tt=(e,t,n)=>e+(t-e)*n,Mi=e=>e<.5?4*e*e*e:1-Math.pow(-2*e+2,3)/2,Tt=e=>{const t=Math.sin(e*12.9898)*43758.5453;return t-Math.floor(t)};function Sa(e,t,n,i,o,a,s,r,l){const c=(f,v,A,F)=>{const L=(l-A)/(F-A);return[f[0]+(v[0]-f[0])*L,f[1]+(v[1]-f[1])*L]},d=c(e,t,o,a),g=c(t,n,a,s),p=c(n,i,s,r),k=c(d,g,o,s),y=c(g,p,a,r);return c(k,y,a,s)}function Si(e,t=8){const n=[];for(const r of e){const l=n[n.length-1];(!l||Math.hypot(r[0]-l[0],r[1]-l[1])>.01)&&n.push(r)}const i=n.length;if(i<2)return n;const o=[[2*n[0][0]-n[1][0],2*n[0][1]-n[1][1]],...n,[2*n[i-1][0]-n[i-2][0],2*n[i-1][1]-n[i-2][1]]],a=(r,l)=>Math.sqrt(Math.hypot(l[0]-r[0],l[1]-r[1]))||.001,s=[];for(let r=0;r<i-1;r++){const l=o[r],c=o[r+1],d=o[r+2],g=o[r+3],p=0,k=p+a(l,c),y=k+a(c,d),f=y+a(d,g);for(let v=0;v<t;v++)s.push(Sa(l,c,d,g,p,k,y,f,k+(y-k)*v/t))}return s.push(n[i-1]),s}const tn=(e,t,n,i,o,a,s)=>{const r=[];for(let l=0;l<=s;l++){const c=(o+(a-o)*l/s)*Math.PI/180;r.push([e+n*Math.cos(c),t+i*Math.sin(c)])}return r},Ya={Y:{w:.8,p:[[0,0],[.4,.56],[.8,0],[.4,.56],[.4,1]]},E:{w:.62,p:[[.62,0],[0,0],[0,.5],[.5,.5],[0,.5],[0,1],[.62,1]]},K:{w:.72,p:[[0,0],[0,1],[0,.56],[.72,1],[0,.56],[.66,0]]},T:{w:.74,p:[[0,0],[.74,0],[.37,0],[.37,1]]},A:{w:.84,p:[[0,1],[.42,0],[.84,1],[.66,.64],[.18,.64]]},W:{w:1.16,p:[[0,0],[.3,1],[.58,.3],[.86,1],[1.16,0]]},O:{w:.76,p:tn(.38,.5,.38,.5,90,450,18),sm:1},R:{w:.7,p:[[0,1],[0,0],[.38,0]].concat(tn(.38,.26,.26,.26,-90,90,8),[[0,.52],[.2,.52],[.7,1]])},S:{w:.64,p:[[.62,.14],[.32,0],[.02,.16],[.1,.4],[.5,.58],[.64,.8],[.34,1],[0,.86]],sm:1},C:{w:.76,p:tn(.38,.5,.38,.5,-40,-320,16),sm:1},N:{w:.76,p:[[0,1],[0,0],[.76,1],[.76,0]]},U:{w:.72,p:[[0,0],[0,.62]].concat(tn(.36,.64,.36,.36,180,0,10),[[.72,0]])},P:{w:.62,p:[[0,1],[0,0],[.34,0]].concat(tn(.34,.28,.28,.28,-90,90,8),[[0,.56]])}};function Ba(e,t,n){for(let i=0;i<t;i++){const o=[e[0]];for(let a=0;a<e.length-1;a++){const s=e[a],r=e[a+1];o.push([s[0]+(r[0]-s[0])*n,s[1]+(r[1]-s[1])*n],[s[0]+(r[0]-s[0])*(1-n),s[1]+(r[1]-s[1])*(1-n)])}o.push(e[e.length-1]),e=o}return e}function La(e,t){const n=[e[0]];for(let i=1;i<e.length;i++){const o=e[i-1],a=e[i],s=Math.hypot(a[0]-o[0],a[1]-o[1]),r=Math.max(1,Math.ceil(s/t));for(let l=1;l<=r;l++)n.push([o[0]+(a[0]-o[0])*l/r,o[1]+(a[1]-o[1])*l/r])}return n}const uo={};function Da(e){if(uo[e])return uo[e];const t="http://www.w3.org/2000/svg",n=document.createElementNS(t,"svg"),i=document.createElementNS(t,"path");n.style.cssText="position:absolute;width:0;height:0;visibility:hidden",i.setAttribute("d",e),n.appendChild(i),document.body.appendChild(n);const o=i.getTotalLength(),a=Math.max(40,Math.ceil(o/2)),s=[];for(let f=0;f<=a;f++){const v=i.getPointAtLength(o*f/a);s.push([v.x,v.y])}n.remove();let r=1e9,l=1e9,c=-1e9,d=-1e9;s.forEach(f=>{r=Math.min(r,f[0]),d=Math.max(d,f[0]),l=Math.min(l,f[1]),c=Math.max(c,f[1])});const g=1/(c-l||1),p=s.map(f=>[(f[0]-r)*g,(f[1]-l)*g]),k=[p[0]];let y=0;for(let f=1;f<p.length;f++)y+=Math.hypot(p[f][0]-p[f-1][0],p[f][1]-p[f-1][1]),y>=.05&&(k.push(p[f]),y=0);return uo[e]={pts:k,width:(d-r)*g}}function Yi(e,t){const n=Gn&&Gn[e];if(n)return typeof n=="string"?Da(n):{pts:n.pts,width:n.width};t=t===void 0?.42:t;let i=0,o=[],a=null;for(const s of e){const r=Ya[s];let l=r.p.map(c=>[i+c[0],c[1]]);if(r.sm||(l=La(Ba(l,2,.2),.1)),a){const c=l[l.length-1];Math.hypot(a[0]-c[0],a[1]-c[1])<Math.hypot(a[0]-l[0][0],a[1]-l[0][1])&&l.reverse();const d=l[0];{const g=Math.max(a[1],d[1]);o.push([(a[0]+d[0])/2,g+(g>.8?.26:.14)])}}o.push(...l),a=l[l.length-1],i+=r.w+t}return{pts:o,width:i-t}}const po=(()=>{const e=Yi("YEKTA"),t=-e.width/2,n=e.pts.map(s=>[s[0]+t,s[1]-.5]),i=n[0],o=n[n.length-1],a=1.7;return[[0,-a],[0,-a+.55],[i[0]*.35,-.95]].concat(n,[[o[0]*.55,o[1]+.85],[0,a-.35],[0,a]])})(),Zo=1.2,Ra={pin:"(max-width:700px) 50vw, (max-width:1100px) 34vw, 25vw"},Fa=(e,t)=>`<img class="im" src="${e.src}"${e.srcset?` srcset="${e.srcset}" sizes="${t}"`:""} width="${e.w}" height="${e.h}" alt="${e.alt}" loading="lazy" decoding="async" draggable="false">`,Ha=e=>`background-image:url(${e.lqip})`;function Qt(e){kt("img.im",e).forEach(t=>{const n=()=>t.classList.add("ld");t.complete&&t.naturalWidth?n():t.addEventListener("load",n,{once:!0})})}S("#links").innerHTML=Yo.map(e=>`<a href="${e[1]}" target="_blank" rel="noopener noreferrer"><span>${e[0]}</span><svg class="knot" viewBox="0 0 120 16" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M-6 11 H46 C54 11 62 3 58 1.5 C54 0 49 9 57 11 C62 12.5 66 11 72 11 H126"/></svg></a>`).join("");S("#wlist").innerHTML=Ue.map((e,t)=>`<li><a href="#/work/${e.slug}" data-i="${t}">${e.title}</a></li>`).join("");Qt(document);const bo=S("#thread"),$=bo.getContext("2d"),Bo=S("#brand"),pn=S("#sub");S("#hairline");const Gt=S("#nav"),Lo=S("#hint"),ei=S("#hintText"),Wa=kt("#hint .dots i"),Ut=S("#scrollHint"),zt=S("#up");let ln=-60,Bi=0,Li=.5,Di=.45;const Re=9,qt=1/120,Pa=6,Ca=.0012,Na=.0022,ti=.06,za=.994,qa=.96,Do=900,Ka=240,ko=28;let te=0,me=0,_e=1,Nn=1,dn=16,ni=0,oi=0,Pe=0,H=0,nt=0,R=new Float64Array(0),D=new Float64Array(0),je=new Float64Array(0),Ze=new Float64Array(0),Ce=new Float64Array(0),Me=new Float64Array(0),Lt=new Float64Array(0),It=new Float64Array(0),$e=0,Fe=0,zn=0,Ri=0,vo=1e9,sn=10,Rn=70,ot=new Uint8Array(0),lt=new Float32Array(0),Fi=[],qn=new Float32Array(0),Kn=new Float32Array(0),On=new Float32Array(0),An=Do,Kt=0,oo=0,Ot=1,mn=0,he="boot",Bt=!1,St=1,Ge=null,cn=0,jn=!1,Fn=0,Oa=0,ja=0,At=null,gn=!1,Ao=!1,fn=!1;const Ua=3200,Ye={on:!1,acc:0,rate:95};let P=null,$n=!1;const Et={x:0,y:0,has:!1,dirty:!1},ge=[],gt=new Ma({lerp:.085,wheelMultiplier:.9,smoothWheel:!0,autoRaf:!1,virtualScroll:e=>{const t=e.event;return!(t&&t.touches&&t.touches.length>1)&&!(t&&t.ctrlKey)}}),dt=()=>ge.length>0,Jt=S("#gal");let wt=null,To=0;function Hi(){const e=we.clientWidth||window.innerWidth,t=window.innerHeight,n=Math.max(1,Math.min(2,window.devicePixelRatio||1)*Nn);(e!==te||t!==me||n!==_e)&&(te=e,me=t,_e=n,bo.width=Math.round(te*_e),bo.height=Math.round(me*_e))}function Ja(){const e=window.scrollY;Fi=kt("[data-st],[data-word]").map(t=>{const n=t.getBoundingClientRect();return{side:t.dataset.st,word:t.dataset.word,align:t.dataset.align,l:n.left,r:n.right,t:n.top+e,b:n.bottom+e}}),we.scrollHeight}function Qa(){const e=te<700,t=e?10:22;Ri=Math.max(me*.98,zn+sn*Re/2+80);const n=Bi,i=[[n,ln]];let o=n,a=ln,s=0,r=1;const l=[];Fi.forEach(w=>{if(w.side==="W"){const Q=Jt.classList.contains("flat")?Math.max(2,Math.round((w.b-w.t)/(me*.9))):5;for(let K=0;K<Q;K++){const q=tt(w.t,w.b,(K+.5)/Q);l.push({x:[.4,.63,.36,.61,.43][K%5]*te,y:q})}}else l.push(Object.assign({loop:!1},w))});const c=[];let d=null;const g=w=>{const Q=i[i.length-1];Math.hypot(w[0]-Q[0],w[1]-Q[1])>.5&&i.push(w)};let p=0;const k=(w,Q,K,q,be=.42)=>{const se=Math.hypot(w-o,Q-a),He=se*be,Ke=Math.max(8,Math.round(se/42)),C=o+s*He,Ee=a+r*He,ye=w-K*He,de=Q-q*He,Qe=Math.min(e?9:24,se*.035),ze=Math.max(1,se/620);p+=1.9;for(let Ae=1;Ae<=Ke;Ae++){const X=Ae/Ke,J=1-X,Y=J*J*J*o+3*J*J*X*C+3*J*X*X*ye+X*X*X*w,ce=J*J*J*a+3*J*J*X*Ee+3*J*X*X*de+X*X*X*Q;let ne=3*J*J*(C-o)+6*J*X*(ye-C)+3*X*X*(w-ye),ue=3*J*J*(Ee-a)+6*J*X*(de-Ee)+3*X*X*(Q-de);const _=Math.hypot(ne,ue)||1,I=Math.sin(Math.PI*X),x=Qe*I*I*Math.sin(X*ze*Math.PI*2+p);g([Y-ue/_*x,ce+ne/_*x])}o=w,a=Q,s=K,r=q},y=(w,Q)=>{const K=Q[0]-w[0],q=Q[1]-w[1],be=Math.hypot(K,q)||1;return[K/be,q/be]};l.forEach((w,Q)=>{if(w.word){const be=Yi(w.word),se={width:be.width,pts:be.pts.slice()};if(Gn&&Gn[w.word]){for(;se.pts.length>9&&se.pts[0][1]<-.42;)se.pts.shift();for(;se.pts.length>9&&se.pts[se.pts.length-1][1]>1.22;)se.pts.pop()}const He=Math.max(24,te*(e?.06:.07)),Ke={WORKS:e?38:Be(te*.056,42,80),CONTACT:e?30:Be(te*.0416,32,61),UP:e?54:Be(te*.06,52,82)}[w.word],C=Math.min(Ke,(te-2*He)/se.width),Ee=se.width*C,ye=w.align==="left"?He:te-He-Ee;let de=Math.min(Math.max((w.t+w.b)/2-C/2,a+130),w.b-C*1.35-Math.max(60,me*.08));w.word==="WORKS"&&(de=w.b-C*1.2-(e?26:Be(me*.045,28,46)));const Qe=ye+se.pts[0][0]*C,ze=de+se.pts[0][1]*C;{const X=y(se.pts[0],se.pts[Math.min(3,se.pts.length-1)]);k(Qe,ze,X[0],X[1])}const Ae=i.length;se.pts.forEach(X=>g([ye+X[0]*C,de+X[1]*C])),c.push([Ae,Ae+se.pts.length-1]);{const X=i[i.length-1],J=y(i[i.length-4],X);o=X[0],a=X[1];const Y=y([0,0],[J[0]*.6,J[1]*.6+.6]);s=Y[0],r=Y[1]}w.word==="UP"&&(d={x:ye-14,y:de-14,w:Ee+28,h:C*1.3+28,y0:de});return}if(w.y!==void 0){k(w.x,w.y,0,1);return}const K=Be(w.side==="L"?tt(w.r,te,.62):tt(0,w.l,.38),22+t,te-22-t),q=w.b-w.t;k(K+t*.5,w.t+q*.12,0,1),k(K-t*.5,w.b-q*.06,0,1)}),d&&(zt.style.left=d.x+"px",zt.style.top=d.y+"px",zt.style.width=d.w+"px",zt.style.height=d.h+"px");const f=d?d.y0-6:1e9,v=Si(i,8),A=[0];for(let w=1;w<v.length;w++)A.push(A[w-1]+Math.hypot(v[w][0]-v[w-1][0],v[w][1]-v[w-1][1]));const F=A[A.length-1],L=Math.max(Fe+ko+20,Math.floor(F/Re)+1),ae=new Float64Array(L),le=new Float64Array(L);let Z=0;for(let w=0;w<L;w++){const Q=Math.min(w*Re,F);for(;Z<A.length-2&&A[Z+1]<Q;)Z++;const K=A[Z+1]-A[Z]||1,q=Be((Q-A[Z])/K,0,1);ae[w]=tt(v[Z][0],v[Z+1][0],q),le[w]=tt(v[Z][1],v[Z+1][1],q)}Ga(ae,le),ot=new Uint8Array(L),c.forEach(([w,Q])=>{const K=A[Math.min(w*8,v.length-1)]/Re,q=A[Math.min(Q*8,v.length-1)]/Re;for(let be=Math.max(0,Math.floor(K)-1);be<=Math.min(L-1,Math.ceil(q)+1);be++)ot[be]=1}),vo=1e9;for(let w=0;w<L;w++)if(le[w]>=f){vo=w;break}lt=new Float32Array(L);{let w=-1e9;const Q=46;for(let K=0;K<L;K++)ot[K]&&(w=K),lt[K]=K-w;w=1e9;for(let K=L-1;K>=0;K--){ot[K]&&(w=K);const q=Math.min(lt[K],w-K),be=Math.min(1,q/Q);lt[K]=ot[K]?0:be*be*(3-2*be)}}}function Ga(e,t){const n=e.length;if(n!==Pe){const i=new Float64Array(n),o=new Float64Array(n),a=new Float64Array(n),s=new Float64Array(n),r=Math.min(Pe,n,H);for(let l=0;l<n;l++)l<r?(i[l]=R[l],o[l]=D[l],a[l]=je[l],s[l]=Ze[l]):(i[l]=e[l],o[l]=t[l],a[l]=i[l],s[l]=o[l]);R=i,D=o,je=a,Ze=s,Pe=n,H=Math.min(H,Pe),qn=new Float32Array(Pe+400),Kn=new Float32Array(Pe+400),On=new Float32Array(Pe+400)}Ce=e,Me=t}function $a(){nt=Math.min(Pe,Fe+ko+1),Lt=new Float64Array(nt),It=new Float64Array(nt);for(let e=0;e<=Fe&&e<nt;e++)Lt[e]=Ce[e],It[e]=Me[e];for(let e=Fe+1;e<nt;e++){const t=(e-Fe)/ko,n=Math.PI/2+.45*Math.cos(2.4*Math.PI*t);Lt[e]=Lt[e-1]+Math.cos(n)*Re,It[e]=It[e-1]+Math.sin(n)*Re}}function Wi(){for(let e=0;e<Pe;e++)e<nt?(R[e]=Lt[e],D[e]=It[e]):(R[e]=Ce[e],D[e]=Me[e]),je[e]=R[e],Ze[e]=D[e];H=nt,St=0,Ge=null,Ao=!1,fn=!1,cn=0,jn=!1,An=Do,Kt=0,oo=0,Ot=1,mn=0,Ye.on=!1,Ye.acc=0,P=null,Bt=!1,gn=!1,At=null,Wa.forEach(e=>e.classList.remove("on")),ei.textContent="Touch",ei.style.opacity=1}function Ht(e){Hi(),Rn=te<760?Be(te*.62/5.4,34,48):Be(te*.2/5.4,38,56),sn=Math.max(8,Math.round(3.4*Rn/Re)),Bi=te*Li,ln=me*Di,zn=ln+sn*Re/2+4*Re,$e=Math.max(2,Math.round((zn-sn*Re/2-ln)/Re)),Fe=$e+sn,pn.style.left=te/2-2.7*Rn+"px",pn.style.top=zn+.98*Rn+"px",Ja(),Qa(),(e||!Bt)&&$a(),e?Wi():Bt&&he==="free"&&(H=Pe),Lo.style.top=Math.min(me-96,(It[nt-1]||me*.7)+64)+"px"}function ii(e,t,n){const i=R[t]-R[e],o=D[t]-D[e],a=Math.hypot(i,o)||1e-6,s=(a-Re)/a*(a<Re?.1:1),r=e===0||e===n?0:1,l=t===n?0:1,c=r+l;if(!c)return;const d=r/c,g=l/c;R[e]+=i*s*d,D[e]+=o*s*d,R[t]-=i*s*g,D[t]-=o*s*g}function Xa(){const e=H;R[e]=R[e-1],D[e]=D[e-1]+Re,je[e]=R[e],Ze[e]=D[e],H++,(D[e]>=Ri||H>=Pe)&&Va()}function Va(){const e=H>0?R[H-1]-Ce[H-1]:0,t=H>0?D[H-1]-Me[H-1]:0;for(let n=H;n<Pe;n++){const i=ot[n]===1?0:Math.exp(-(n-H)/45);R[n]=Ce[n]+e*i,D[n]=Me[n]+t*i,je[n]=R[n],Ze[n]=D[n]}H=Pe,Ye.on=!1,An=0,Bt=!0,oo=1}function _a(e){if(Ye.on)for(Ye.rate=Math.min(150,Ye.rate+qt*85),Ye.acc+=Ye.rate*qt;Ye.acc>=1&&Ye.on&&H<Pe;)Ye.acc-=1,Xa();const t=An*qt*qt,n=Ca*Kt,i=oo*.0056,o=P?P.i:-1,a=Kt>0?qa:za,s=Na*Ot;for(let r=1;r<H;r++){if(r===o)continue;const l=(R[r]-je[r])*a,c=(D[r]-Ze[r])*a;je[r]=R[r],Ze[r]=D[r];const d=ot[r]===1,g=d?n*5:n,p=lt[r]===void 0?1:lt[r];let y=((d?Ce[r]:Ce[r]+p*mn*(12*Math.sin(e*4e-4+Me[r]*55e-5)+7*Math.sin(e*65e-5+Me[r]*.0011+1.7)))-R[r])*g+(i&&!d?Math.sin(e*9e-4+r*.012)*i*p:0),f=t+(Me[r]-D[r])*g;s&&r>Fe&&r<nt&&(y+=(Lt[r]-R[r])*s,f+=(It[r]-D[r])*s),R[r]+=l+y,D[r]+=c+f}if(R[0]=Ce[0],D[0]=Me[0],je[0]=R[0],Ze[0]=D[0],P&&o<H){let r=P.px+P.ox-Ce[o],l=P.py+P.oy-Me[o];const c=Math.hypot(r,l),d=P.max||Ka;c>d&&(r*=d/c,l*=d/c);{const g=P.k||.12;P.cx+=(Ce[o]+r-P.cx)*g,P.cy+=(Me[o]+l-P.cy)*g}R[o]=P.cx,D[o]=P.cy,je[o]=R[o],Ze[o]=D[o]}for(let r=0;r<Pa;r++){for(let l=0;l<H-1;l++)ii(l,l+1,o);for(let l=H-2;l>=0;l--)ii(l,l+1,o)}if(Kt>0){for(let r=1;r<H-1;r++)r===o||ot[r]===1||(R[r]+=((R[r-1]+R[r+1])*.5-R[r])*ti,D[r]+=((D[r-1]+D[r+1])*.5-D[r])*ti);if(Bt&&!P)for(let r=1;r<H-1;r++){const l=1-lt[r];if(!(l>.002))continue;const c=l*l*.18,d=(Ce[r]-R[r])*c,g=(Me[r]-D[r])*c;R[r]+=d,D[r]+=g,je[r]+=d,Ze[r]+=g}}}function Ro(e,t,n){let i=-1,o=n*n;for(let a=1;a<H;a++){const s=D[a]-t;if(s>n||s<-n)continue;const r=R[a]-e,l=r*r+s*s;l<o&&(o=l,i=a)}return i}const Za=8.5,ai=.95,$t=7e3,ft=new Float32Array($t),yt=new Float32Array($t),yn=new Float32Array($t),Io=new Float32Array($t),Eo=new Float32Array($t);let it=0;function mo(e,t,n){it<$t&&(ft[it]=e,yt[it]=t,yn[it]=n,it++)}function es(e,t,n,i,o){if(it=0,!(i<2)){if(mo(e[0],t[0],n?n[0]:0),i===2){const a=Math.hypot(e[1]-e[0],t[1]-t[0]),s=Math.max(1,Math.ceil(a/o));for(let r=1;r<=s;r++){const l=r/s;mo(tt(e[0],e[1],l),tt(t[0],t[1],l),n?tt(n[0],n[1],l):0)}}else for(let a=1;a<i-1;a++){const s=a===1?e[0]:(e[a-1]+e[a])/2,r=a===1?t[0]:(t[a-1]+t[a])/2,l=n?a===1?n[0]:(n[a-1]+n[a])/2:0,c=a===i-2?e[i-1]:(e[a]+e[a+1])/2,d=a===i-2?t[i-1]:(t[a]+t[a+1])/2,g=n?a===i-2?n[i-1]:(n[a]+n[a+1])/2:0,p=e[a],k=t[a],y=Math.hypot(p-s,k-r)+Math.hypot(c-p,d-k),f=Math.max(1,Math.ceil(y/o));for(let v=1;v<=f;v++){const A=v/f,F=1-A;mo(F*F*s+2*F*A*p+A*A*c,F*F*r+2*F*A*k+A*A*d,tt(l,g,A))}}if(!n){let a=0;yn[0]=0;for(let s=1;s<it;s++)a+=Math.hypot(ft[s]-ft[s-1],yt[s]-yt[s-1]),yn[s]=a}for(let a=0;a<it;a++){const s=a>0?a-1:0,r=a<it-1?a+1:it-1;let l=ft[r]-ft[s],c=yt[r]-yt[s];const d=Math.hypot(l,c)||1;Io[a]=-c/d,Eo[a]=l/d}}}const nn={core:"#4d090c",back:"#880f15",f1:"#b01a1d",f2:"#c52f25",f3:"#de5642"};function ts(e,t,n,i){if(n===void 0&&(n=0,i=it-1),i-n<1)return;const o=new Path2D;o.moveTo(ft[n],yt[n]);for(let d=n+1;d<=i;d++)o.lineTo(ft[d],yt[d]);const a=new Path2D,s=new Path2D,r=new Path2D,l=new Path2D,c=2*Math.PI/Za;for(let d=n;d<i;d++){const g=yn[d]*c,p=yn[d+1]*c;for(let k=0;k<2;k++){const y=k*Math.PI,f=ai*Math.sin(g+y),v=ai*Math.sin(p+y),A=Math.cos((g+p)/2+y),F=A<=0?a:A<.35?s:A<.7?r:l;F.moveTo(ft[d]+Io[d]*f,yt[d]+Eo[d]*f),F.lineTo(ft[d+1]+Io[d+1]*v,yt[d+1]+Eo[d+1]*v)}}$.globalAlpha=e,$.save(),$.translate(.9,1.1),$.strokeStyle="rgba(0,0,0,.4)",$.lineWidth=4.2,$.stroke(o),$.restore(),$.strokeStyle=nn.core,$.lineWidth=2.9,$.stroke(o),$.lineWidth=1.9,$.strokeStyle=nn.back,$.stroke(a),$.strokeStyle=nn.f1,$.stroke(s),$.strokeStyle=nn.f2,$.stroke(r),$.strokeStyle=nn.f3,$.stroke(l),$.save(),$.translate(-.55,-.65),$.strokeStyle="rgba(255,175,150,.13)",$.lineWidth=1,$.stroke(o),$.restore(),$.globalAlpha=1}function ns(e,t,n,i){const o=Math.hypot(n,i)||1;n/=o,i/=o;const a=new Path2D;for(let s=0;s<8;s++){const r=(s-3.5)*.3+(Tt(s*3.1)-.5)*.2,l=Math.cos(r),c=Math.sin(r),d=n*l-i*c,g=n*c+i*l,p=4+Tt(s*7.7)*9;a.moveTo(e-n*2,t-i*2),a.quadraticCurveTo(e+d*p*.5+(Tt(s)-.5)*2,t+g*p*.5,e+d*p,t+g*p)}$.strokeStyle="rgba(205,60,48,.7)",$.lineWidth=.8,$.lineCap="round",$.stroke(a)}function os(){const e=R[$e],t=D[$e],n=R[Fe],i=D[Fe];let o=n-e,a=i-t;const s=Math.hypot(o,a)||1;return o/=s,a/=s,{cx:(e+n)/2,cy:(t+i)/2,dx:o,dy:a,nx:a,ny:-o,len:s}}function is(e,t){const n=po.length,i=[],o=t.len/3.4;for(let a=0;a<n;a++){const s=a/(n-1),r=Be(St*(1+Zo)-Zo*s,0,1),l=-1.7+3.4*s;let c=po[a][0]*r,d=l+(po[a][1]-l)*r;cn>.01&&a>0&&a<n-1&&(c+=Math.sin(e*.045+a*1.9)*cn*.05,d+=Math.cos(e*.05+a*1.3)*cn*.04),i.push([t.cx+t.dx*d*o+t.nx*c*o,t.cy+t.dy*d*o+t.ny*c*o])}return Si(i,3)}function Pi(){return{x:(R[$e]+R[Fe])/2,y:(D[$e]+D[Fe])/2-window.scrollY}}function as(e){if($.setTransform(_e,0,0,_e,0,0),$.clearRect(0,0,te,me),he==="boot"||he==="title"||he==="hands"||dt()||H<2)return;const t=window.scrollY;$.setTransform(_e,0,0,_e,0,-t*_e);const n=t-360,i=t+me+360;let o=-1,a=-1;for(let g=0;g<H;g++)D[g]>=n&&D[g]<=i&&(o<0&&(o=g),a=g);if(o<0)return;o=Math.max(0,o-1),a=Math.min(H-1,a+1),$.lineCap="round",$.lineJoin="round";const s=St>.003&&$e>=o-1&&Fe<=a+1&&Fe<H;let r=null;s&&(r=os());const l=s?is(e,r):null;let c=0;for(let g=o;g<=a;g++)if(!(s&&g>$e&&g<Fe)&&(qn[c]=R[g],Kn[c]=D[g],On[c++]=g*Re,s&&g===$e)){const p=l.length;for(let k=1;k<p-1;k++)qn[c]=l[k][0],Kn[c]=l[k][1],On[c++]=tt($e*Re,Fe*Re,k/(p-1))}if(c<2)return;es(qn,Kn,On,c,1.2),ts(1);const d=new Path2D;for(let g=Math.max(o,1);g<=Math.min(a,H-2);g++){if(s&&g>=$e&&g<=Fe||Tt(g)>.62)continue;let p=R[g+1]-R[g-1],k=D[g+1]-D[g-1];const y=Math.hypot(p,k)||1;p/=y,k/=y;const f=Tt(g*7+3)>.5?1:-1,v=3+Tt(g*13+5)*5,A=(Tt(g*5+1)-.5)*1.3,F=-k*f,L=p*f,ae=F*Math.cos(A)+p*Math.sin(A),le=L*Math.cos(A)+k*Math.sin(A);d.moveTo(R[g]+F*1.3,D[g]+L*1.3),d.quadraticCurveTo(R[g]+F*1.3+ae*v*.6,D[g]+L*1.3+le*v*.6+.8,R[g]+F*1.3+ae*v,D[g]+L*1.3+le*v+1.4)}$.strokeStyle="rgba(235,120,100,.3)",$.lineWidth=.6,$.stroke(d),a===H-1&&H>=3&&ns(R[H-1],D[H-1],R[H-1]-R[H-3],D[H-1]-D[H-3])}function Ci(){he="hands",we.classList.add("locked"),Bo.classList.remove("show"),pn.classList.remove("show"),Gt.classList.remove("show"),Yt.classList.remove("show"),Ut.classList.remove("show"),H=2,Ye.on=!1,P=null,gn=!1,Ft.start();let e=!1;try{e=localStorage.getItem("yekta_seen")==="1"}catch{}e&&setTimeout(()=>{he==="hands"&&S("#skip").classList.add("show")},1600)}function Xn(e,t){try{localStorage.setItem("yekta_seen","1")}catch{}S("#skip").classList.remove("show"),Li=e/te,Di=t/me,Ht(!1),Bt=!1;for(let n=0;n<Pe;n++)R[n]=Ce[n],D[n]=Me[n],je[n]=R[n],Ze[n]=D[n];H=3,St=0,Ge=null,An=Do,Kt=1,oo=0,Ot=0,mn=0,Ye.on=!0,Ye.acc=0,Ye.rate=26,P=null,gn=!1,At=null,he="free",we.classList.remove("locked"),Gt.classList.add("show"),Bo.classList.add("show"),Yt.classList.add("show"),setTimeout(()=>{window.scrollY<30&&Ut.classList.add("show")},3200)}function Ni(e,t){he!=="knot"||jn||!fn||(jn=!0,setTimeout(()=>{jn=!1},520),pn.classList.remove("show"),Ge={t0:performance.now(),d:2200,from:St,to:0,ease:Mi},Lo.classList.remove("show"),setTimeout(ss,800))}function ss(){he="free",Kt=1,Ye.rate=30,Ye.on=!0,Ye.acc=0,we.classList.remove("locked"),Gt.classList.add("show"),Bo.classList.add("show"),Yt.classList.add("show"),setTimeout(()=>{window.scrollY<30&&Ut.classList.add("show")},1300)}function rs(){if(he!=="free"||gn||dt())return;gn=!0,Ut.classList.remove("show"),Gt.classList.remove("show"),gt.scrollTo(0,{duration:2.2,easing:n=>1-Math.pow(1-n,4)});const e=performance.now(),t=()=>{window.scrollY<=2||performance.now()-e>4500?hs():requestAnimationFrame(t)};t()}function hs(){we.classList.add("locked");let e=H;for(let t=0;t<H;t++)if(D[t]>me+260){e=t;break}H=Math.max(e,4),An=0,Ye.on=!1,P=null,At={t0:performance.now(),acc:0},he="reel"}zt.addEventListener("click",rs);zt.addEventListener("mouseenter",()=>{if(he==="free")for(let e=Math.max(1,vo);e<H;e++)je[e]-=(Tt(e*3.7)-.5)*1.6});const b={ctx:null,on:!1,ks:{}};{let e=null;try{e=localStorage.getItem("yekta_sound")}catch{}b.on=e==="on"}function Tn(){if(!b.on)return;if(b.ctx){b.ctx.state==="suspended"&&b.ctx.resume();return}const e=window.AudioContext||window.webkitAudioContext;if(e)try{const t=new e;b.ctx=t,b.master=t.createGain(),b.master.gain.value=.9,b.tone=t.createBiquadFilter(),b.tone.type="lowpass",b.tone.frequency.value=2600,b.tone.Q.value=.5;const n=t.createDynamicsCompressor();n.threshold.value=-20,n.ratio.value=3,b.master.connect(b.tone),b.tone.connect(n),n.connect(t.destination);const i=Math.floor(t.sampleRate*1.3),o=t.createBuffer(2,i,t.sampleRate);for(let p=0;p<2;p++){const k=o.getChannelData(p);let y=0;for(let f=0;f<i;f++)y=y*.86+(Math.random()*2-1)*.14,k[f]=y*Math.pow(1-f/i,2.2)*3.2}const a=t.createConvolver();a.buffer=o;const s=t.createGain();s.gain.value=.14,b.tone.connect(a),a.connect(s),s.connect(n);const r=t.sampleRate*2,l=t.createBuffer(1,r,t.sampleRate),c=l.getChannelData(0);let d=0;for(let p=0;p<r;p++){const k=Math.random()*2-1;d=.97*d+.03*k,c[p]=d*5+k*.05}b.noise=l;const g=()=>{const p=t.createBufferSource();return p.buffer=l,p.loop=!0,p.start(),p};b.f2=t.createBiquadFilter(),b.f2.type="bandpass",b.f2.Q.value=.8,b.f2.frequency.value=2600,b.g2=t.createGain(),b.g2.gain.value=0,g().connect(b.f2),b.f2.connect(b.g2),b.g2.connect(b.master),b.f1=t.createBiquadFilter(),b.f1.type="lowpass",b.f1.frequency.value=140,b.g1=t.createGain(),b.g1.gain.value=0,g().connect(b.f1),b.f1.connect(b.g1),b.g1.connect(b.master)}catch{b.ctx=null}}const Fo=()=>b.ctx.currentTime;function ht(e,t,n,i,o){const a=b.ctx,s=Fo(),r=a.createBufferSource(),l=a.createBiquadFilter(),c=a.createGain();r.buffer=b.noise,l.type=o||"bandpass",l.frequency.value=e,l.Q.value=t,c.gain.setValueAtTime(0,s),c.gain.linearRampToValueAtTime(i,s+.006),c.gain.exponentialRampToValueAtTime(1e-4,s+n),r.connect(l),l.connect(c),c.connect(b.master),r.start(s,Math.random()*1.5),r.stop(s+n+.02)}function ls(){!b.ctx||!b.on||(ht(3e3,.8,.13,.085,"bandpass"),ht(180,1,.05,.05,"lowpass"))}function io(e,t,n){if(!b.ctx)return;const i=Be(t/240,0,1),o=Be(n/30,0,1),a=Fo(),s=e&&b.on&&o>.03;b.g2.gain.setTargetAtTime(s?.012+o*.085:0,a,.02),b.f2.frequency.setTargetAtTime(2300+i*1300+o*1500,a,.03)}function ds(e){if(!b.ctx||!b.on)return;const t=Be(e/240,0,1);ht(2700+t*600,.9,.16,.07*(.4+t),"bandpass")}function cs(e){if(!b.ctx||!b.on)return;const t=Be(Math.abs(e)/160,.3,1);ht(430,2.2,.075,.085*t),ht(130,1,.12,.1*t,"lowpass")}function Ho(e){if(!b.ctx||!b.on)return;const t=Be(Math.abs(e)/200,0,1),n=Fo();b.g1.gain.setTargetAtTime(t*t*.1,n,.12),b.f1.frequency.setTargetAtTime(120+t*620,n,.14)}const Yt=S("#snd");Yt.textContent=b.on?"Sound on":"Sound off";Yt.setAttribute("aria-pressed",b.on);Yt.addEventListener("click",()=>{b.on=!b.on,Yt.textContent=b.on?"Sound on":"Sound off",Yt.setAttribute("aria-pressed",b.on);try{localStorage.setItem("yekta_sound",b.on?"on":"off")}catch{}b.on?Tn():b.ctx&&(io(!1,0,0),Ho(0)),En(b.on&&!In)});window.addEventListener("pointerdown",Tn,{passive:!0});const pe={el:null,g:null,on:!1};let In=!1;function En(e){if(pe.on=e,e){if(!b.ctx)return;if(!pe.el){const i=new Audio;i.src="audio/bg.mp3",i.loop=!0,i.preload="auto",i.setAttribute("playsinline","");try{const o=b.ctx.createMediaElementSource(i),a=b.ctx.createGain();a.gain.value=0,o.connect(a),a.connect(b.ctx.destination),pe.g=a}catch{pe.g=null}pe.el=i}const t=b.ctx.currentTime;pe.g&&(pe.g.gain.cancelScheduledValues(t),pe.g.gain.setValueAtTime(pe.g.gain.value,t),pe.g.gain.linearRampToValueAtTime(.5,t+2.5));const n=pe.el.play();n&&n.catch&&n.catch(()=>{})}else if(pe.el){if(pe.g&&b.ctx){const t=b.ctx.currentTime;pe.g.gain.cancelScheduledValues(t),pe.g.gain.setValueAtTime(pe.g.gain.value,t),pe.g.gain.linearRampToValueAtTime(0,t+.8)}setTimeout(()=>{!pe.on&&pe.el&&pe.el.pause()},850)}}window.addEventListener("pointerdown",()=>{b.on&&!pe.on&&!In&&En(!0)},{passive:!0});window.addEventListener("keydown",()=>{b.on&&!pe.on&&!In&&(Tn(),En(!0))});document.addEventListener("visibilitychange",()=>{if(pe.el){if(document.hidden)pe.el.pause();else if(pe.on){const e=pe.el.play();e&&e.catch&&e.catch(()=>{})}}});function zi(e,t,n){Tn(),ls(),P={i:e,px:t,py:n,ox:R[e]-t,oy:D[e]-n,cx:R[e],cy:D[e],mv:0,t0:performance.now()},we.classList.remove("grab"),we.classList.add("grabbing"),$n=!0}function qi(e,t){P&&(P.mv+=Math.hypot(e-P.px,t-P.py),P.sp=(P.sp||0)+Math.hypot(e-P.px,t-P.py),P.px=e,P.py=t)}function xn(e){if(!P||P.auto&&e!==!0)return;{const n=P.i,i=Math.hypot(P.cx-Ce[n],P.cy-Me[n]);io(!1,0,0),ds(i)}const t=P;P=null,we.classList.remove("grabbing"),wt&&!t.auto&&t.mv<6&&performance.now()-t.t0<450&&!dt()&&!(e&&e.type==="touchcancel")&&wt.tap(t.px,t.py-window.scrollY),setTimeout(()=>{$n=!1},60)}window.addEventListener("mousemove",e=>{Et.x=e.clientX,Et.y=e.clientY,Et.has=!0,Et.dirty=!0,P&&qi(e.clientX,e.clientY+window.scrollY)});window.addEventListener("mousedown",e=>{if(e.button!==0||dt()||he!=="free"||e.target.closest&&e.target.closest(".up-hit"))return;const t=Ro(e.clientX,e.clientY+window.scrollY,20);t>0&&(zi(t,e.clientX,e.clientY+window.scrollY),e.preventDefault())},!0);window.addEventListener("mouseup",xn);window.addEventListener("touchstart",e=>{if(e.touches.length>1){P&&xn();return}if(dt()||he!=="free"||!e.touches.length||e.target.closest&&e.target.closest(".up-hit"))return;const t=e.touches[0],n=Ro(t.clientX,t.clientY+window.scrollY,24);n>0&&(zi(n,t.clientX,t.clientY+window.scrollY),e.preventDefault())},{passive:!1});window.addEventListener("touchmove",e=>{if(!P||!e.touches.length)return;if(e.touches.length>1){xn();return}e.preventDefault();const t=e.touches[0];qi(t.clientX,t.clientY+window.scrollY)},{passive:!1});window.addEventListener("touchend",xn);window.addEventListener("touchcancel",xn);window.addEventListener("click",e=>{$n&&(e.stopPropagation(),e.preventDefault(),$n=!1)},!0);window.addEventListener("pointerdown",e=>{if(he!=="knot"||!fn)return;const t=Pi(),n=Math.hypot(R[Fe]-R[$e],D[Fe]-D[$e])/3.4,i=(e.clientX-t.x)/Math.max(n*3,150),o=(e.clientY-t.y)/Math.max(n*1.7,100);i*i+o*o<1&&Ni(e.clientX,e.clientY)});window.addEventListener("keydown",e=>{if(he==="knot"&&(e.key==="Enter"||e.key===" ")&&(e.preventDefault(),Pi(),Ni()),e.key==="Escape"&&ge.length){const t=ge[ge.length-1];t===Ve||t===Xe||t===ct||t===kn||t===vn?pt():t===ut&&Mt?ta():t===ut&&Dt?pt():et(t)}});const Ki=new IntersectionObserver(e=>{e.forEach(t=>{if(!t.isIntersecting)return;const n=t.target;n.classList.add("in"),Ki.unobserve(n)})},{threshold:.08});matchMedia("(hover:hover) and (pointer:fine)").matches;const us=S("#nav"),ps=S("#contact .text"),ms=S("#domePin");let si=!1,gs=0;function ri(){Jt.classList.add("flat");const e=S("#domeFlat");e.firstChild||(e.innerHTML=Ds(),e.addEventListener("click",t=>{const n=t.target.closest(".pin");n&&ro(+n.dataset.i,n)}),Qt(e)),Ht(!1)}function Oi(){Ii(()=>import("./dome-BVrMiYYg.js"),[],import.meta.url).then(e=>{wt=e.createDome({sec:Jt,pin:ms,works:Ue,open:(t,n)=>ro(t,n),busy:()=>!!P,tick:cs,hum:Ho,lost:()=>{wt=null,++gs<3?setTimeout(Oi,400):ri()}})}).catch(e=>{console.info("works wall: "+(e&&e.message)),wt=null,ri()})}{const e=()=>dt()||!!(so()||Mn()||ao()!==void 0||ho()!==void 0||Sn()||Rt()),t=()=>{if(!si){if(e()){setTimeout(t,250);return}si=!0,Oi()}};if("IntersectionObserver"in window){const n=new IntersectionObserver(i=>{i.some(o=>o.isIntersecting)&&(n.disconnect(),t())},{rootMargin:"100% 0px 100% 0px"});n.observe(Jt),addEventListener("load",()=>setTimeout(t,3500),{once:!0})}else t()}function fs(e){const t=Jt.getBoundingClientRect();{const i=us.getBoundingClientRect(),o=ps.getBoundingClientRect();we.classList.toggle("at-contact",o.top<i.bottom+10&&o.bottom>i.top&&o.left<i.right&&o.right>i.left)}if(we.classList.toggle("in-dome",!Jt.classList.contains("flat")&&t.top<me*.3&&t.bottom>me*.7),!wt)return;wt.frame(e);const n=wt.vx;if(n&&he==="free"){const i=window.scrollY,o=Be(n,-40,40)*.07;for(let a=1;a<H;a++){if(ot[a]===1)continue;const s=Me[a]-i;s<-120||s>me+120||s<t.top||s>t.bottom||(R[a]+=o*(.25+.75*Math.sin(Be(s/me,0,1)*Math.PI)))}}}kt(".rv").forEach(e=>Ki.observe(e));const hi=S("#gallery"),ut=S("#sonic"),Ve=S("#sheet"),De=S("#sheetIn"),xo=S("#sonicIn");function Wt(e){if(ge.includes(e))return;ge.length||(To=performance.now()),ge.push(e),we.classList.add("modal"),e.removeAttribute("inert"),e.setAttribute("aria-hidden","false"),e.scrollTop=0,e.classList.add("open");const t=S(".close",e);t&&t.focus({preventScroll:!0})}function et(e){const t=ge.indexOf(e);t<0||(ge.splice(t,1),e.classList.remove("open"),e.setAttribute("inert",""),e.setAttribute("aria-hidden","true"),ge.length||(we.classList.remove("modal"),Uo()),setTimeout(()=>{e===ut&&!ge.includes(ut)&&(xo.innerHTML="",In=!1,b.on&&b.ctx&&En(!0)),ge.length||we.classList.remove("modal")},620))}S(".close",hi).addEventListener("click",()=>et(hi));S(".close",ut).addEventListener("click",()=>{Mt?ta():Dt?pt():et(ut)});S(".close",Ve).addEventListener("click",()=>pt());const Mo=e=>String(e).padStart(2,"0"),Xt="YEKTA | overthink(paint)ing";let Ne=-1,rn=null;const wn=Ue.length,ys=e=>e.replace(/&/g,"&amp;").replace(/</g,"&lt;"),ji=e=>e.split(" ").map(t=>`<span class="wd">${[...t].map(n=>`<span class="ch">${ys(n)}</span>`).join("")}</span>`).join(" ");function Wo(e){e.style.fontSize="";let t=parseFloat(getComputedStyle(e).fontSize),n=t*1.02,i=0;const o=()=>{const a=e.parentElement.clientWidth-parseFloat(getComputedStyle(e.parentElement).paddingLeft)*2;return e.scrollHeight>n*2.15||[...e.querySelectorAll(".wd")].some(s=>s.offsetWidth>a+1)};for(;o()&&i++<14;)t*=.92,n=t*1.02,e.style.fontSize=t+"px"}function Ui(e,t,n,i){return`<img class="${t}" src="${e.src}" srcset="${e.srcset}" sizes="${n}" width="${e.w}" height="${e.h}" alt="${e.alt}" decoding="async" fetchpriority="high" draggable="false">`}function Ji(e,t){return`<img class="dimg" src="${e.details[t]}" width="760" height="760" alt="${e.title}, detail ${t+1}" decoding="async" loading="lazy" draggable="false">`}const Po="(max-width:900px) 100vw, 52vw";function Qi(e){return/objkt\.com/.test(e)?"objkt":/networked\.art/.test(e)?"networked.art":/manifold\.xyz/.test(e)?"Manifold":"View"}function ws(e){const t=Ue[e];return`<article class="wb">
    <header class="wb-bar su" style="--d:.1s">
      <a class="wb-back" href="#/"><i></i>Works</a>
      <span class="wb-idx"><b class="wb-n">${Mo(e+1)}</b> <em>/</em> ${Mo(wn)}</span>
      <button class="wb-theme" type="button" aria-label="Invert colours" aria-pressed="false"><i></i></button>
      <button class="wb-x" type="button" aria-label="Close"><i></i><i></i></button>
    </header>
    <div class="wb-grid">
      <figure class="wb-main bx"><div class="wb-img">${Ui(t,"mimg",Po)}</div></figure>
      <div class="wb-right">
        <div class="wb-top">
          <section class="wb-info bx su" style="--d:.3s"><h1 class="wb-title" aria-label="${t.title}">${ji(t.title)}</h1><div class="wb-pile" aria-hidden="true"></div></section>
          <div class="wb-side su" style="--d:.4s">
            <dl class="wb-meta">
              <div class="bx"><dt>Medium</dt><dd class="v-med">${t.medium}</dd></div>
              <div class="bx"><dt>Year</dt><dd class="v-year">${t.year}</dd></div>
              <div class="bx"><dt>Collect</dt><dd><a class="v-link" href="${t.link}" target="_blank" rel="noopener noreferrer">${Qi(t.link)}<span aria-hidden="true">↗</span></a></dd></div>
            </dl>
            <nav class="wb-nav" aria-label="Works">
              <button class="wb-prev" type="button" aria-label="Previous work"><i></i><span>Back</span></button>
              <button class="wb-next" type="button" aria-label="Next work"><span>Next</span><i></i></button>
            </nav>
          </div>
        </div>
        <section class="wb-desc bx su" style="--d:.45s"><p class="v-desc">${t.desc||""}</p><nav class="wb-world" aria-label="More on this work">${Gi(t)}</nav></section>
        <div class="wb-details su" style="--d:.5s">${[0,1].map(n=>`<figure class="wb-d bx"><div class="dwrap">${Ji(t,n)}</div></figure>`).join("")}</div>
      </div>
    </div>
  </article>`}function Gi(e){const t=ya[e.slug];return t?(t.read?`<a href="${_n(t.read)}" data-read="${t.read}">Read</a>`:"")+(t.play?`<a href="${zo(t.play)}" data-play="${t.play}">Play</a>`:"")+(t.listen?`<a href="${qo(t.listen.split("/")[0])}" data-listen="${t.listen}">Listen</a>`:""):""}function bs(e){const t=S(".wb-world",De);if(!t)return;const n=Gi(e);if(t._v=n,t.getAnimations().forEach(i=>i.cancel()),bt){t.innerHTML=n;return}t.animate([{opacity:1},{opacity:0}],{duration:240,fill:"forwards"}).onfinish=()=>{t._v===n&&(t.innerHTML=n,t.animate([{opacity:0},{opacity:1}],{duration:400,fill:"forwards"}))}}function ks(e,t){const n=e.getBoundingClientRect(),i=t.getBoundingClientRect();if(!i.width||!i.height||!n.width)return!1;const o=n.left+n.width/2-(i.left+i.width/2),a=n.top+n.height/2-(i.top+i.height/2),s=n.width/i.width;return t.animate([{transform:`translate(${o}px,${a}px) scale(${s})`,opacity:.6},{transform:"none",opacity:1}],{duration:1100,easing:"cubic-bezier(.16,1,.3,1)"}),!0}function li(e){const t=Ue[(e+wn)%wn];if(t._pre)return;t._pre=1;const n=new Image;n.decoding="async",n.sizes=Po,n.srcset=t.srcset,n.src=t.src,t.details.forEach(i=>{const o=new Image;o.src=i})}function $i(){const e=()=>{li(Ne+1),li(Ne-1)},t=De.querySelector(".mimg");t&&!t.complete?(t.addEventListener("load",e,{once:!0}),t.addEventListener("error",e,{once:!0}),setTimeout(e,4e3)):e()}let Vn="dark";try{Vn=localStorage.getItem("yekta_theme")||"dark"}catch{}function Co(e){const t=e?Vn:"dark";t==="light"?we.dataset.theme="light":delete we.dataset.theme;const n=S(".wb-theme",De);n&&n.setAttribute("aria-pressed",t==="light");const i=S("meta[name=theme-color]");i&&i.setAttribute("content",t==="light"?"#ecebe6":"#0d0d0d")}const bt=matchMedia("(prefers-reduced-motion: reduce)").matches;let xt=null,di=null;const vs=()=>di||(di=Ii(()=>import("./matter-D5tLeG8V.js").then(e=>e.m),[],import.meta.url).then(e=>{xt=e.default||e}).catch(()=>{}));let rt=null;function As(e){if(rt&&rt.card===e&&rt.card.isConnected)return rt;rt&&rt.stop();const{Engine:t,Bodies:n,Composite:i}=xt,o=t.create({gravity:{x:0,y:2.4},positionIterations:10,velocityIterations:8}),a=e.clientWidth,s=e.clientHeight,r=200,l={category:1,mask:3},c=n.rectangle(a/2,s-6+r/2,a*3,r,{isStatic:!0,friction:.9,restitution:.05,collisionFilter:l}),d=n.rectangle(-r/2+2,s/2-s,r,s*4,{isStatic:!0,friction:.4,collisionFilter:l}),g=n.rectangle(a+r/2-2,s/2-s,r,s*4,{isStatic:!0,friction:.4,collisionFilter:l});i.add(o.world,[c,d,g]);const p={card:e,eng:o,items:[],raf:0,last:0,tick(k){let y=Math.min(50,k-(p.last||k))||16.6;for(p.last=k;y>0;){const f=Math.min(8.3,y);t.update(o,f),y-=f;for(const v of p.items){const A=v.b,F=A.velocity;let L=F.x,ae=F.y;ae<-1.6&&(ae=-1.6),Math.abs(L)>3&&(L=Math.sign(L)*3),ae>7&&(ae=7),(L!==F.x||ae!==F.y)&&xt.Body.setVelocity(A,{x:L,y:ae}),Math.abs(A.angularVelocity)>.16&&xt.Body.setAngularVelocity(A,Math.sign(A.angularVelocity)*.16)}}for(const f of p.items){if(!f.ghost)continue;const v=f.b.bounds;p.items.some(A=>A!==f&&xt.Bounds.overlaps(v,A.b.bounds))||(f.ghost=!1,f.b.collisionFilter.mask=3)}for(const f of p.items){const v=f.b;f.el.style.transform=`translate(${v.position.x-f.w/2}px,${v.position.y-f.h/2}px) rotate(${v.angle}rad)`}p.raf=p.items.length?requestAnimationFrame(p.tick):0},kick(){p.raf||(p.last=0,p.raf=requestAnimationFrame(p.tick))},stop(){cancelAnimationFrame(p.raf),p.raf=0,p.items.forEach(k=>k.el.remove()),p.items=[]}};return rt=p}function Ts(e,t){const n=S(".wb-info",De),i=S(".wb-title",n),o=S(".wb-pile",n),a=n.getBoundingClientRect(),s=parseFloat(getComputedStyle(i).fontSize),r=kt(".ch",i).filter(l=>l.textContent.trim());if(!bt&&xt&&r.length){const l=As(n),{Bodies:c,Body:d,Composite:g}=xt,p=s*.74;r.forEach((k,y)=>{const f=k.getBoundingClientRect();if(!f.width)return;const v=k.textContent,A=v===v.toLowerCase()&&v!==v.toUpperCase(),F=Math.max(s*.18,f.width*.9),L=A&&!/[bdfhklt]/.test(v)?s*.54:p,ae=f.left-a.left+f.width/2,le=f.top-a.top+f.height*.56+(L<p?(p-L)/2:0),Z=document.createElement("span");Z.className="brick",Z.textContent=v,Z.style.cssText=`width:${F}px;height:${L}px;font-size:${s}px;line-height:${L}px`,o.appendChild(Z);const w=c.rectangle(ae,le,F,L,{friction:.7,frictionStatic:1.2,restitution:.12,density:.002,frictionAir:.012,chamfer:{radius:Math.min(F,L)*.08},collisionFilter:{category:2,mask:3}}),Q={b:w,el:Z,w:F,h:L};Z.style.transform=`translate(${ae-F/2}px,${le-L/2}px)`,setTimeout(()=>{Z.isConnected&&(l.items.some(K=>xt.Bounds.overlaps(w.bounds,K.b.bounds))&&(Q.ghost=!0,w.collisionFilter.mask=1,setTimeout(()=>{Q.ghost&&(Q.ghost=!1,w.collisionFilter.mask=3)},450)),g.add(l.eng.world,w),l.items.push(Q),d.setVelocity(w,{x:t*(.4+Math.random()*1.2)+(Math.random()-.5)*1.2,y:-(Math.random()*1.5)}),d.setAngularVelocity(w,(Math.random()-.5)*.12),l.kick())},y*45+Math.random()*30),setTimeout(()=>{Z.animate([{opacity:1},{opacity:0}],{duration:900,fill:"forwards"}).onfinish=()=>{Z.remove(),g.remove(l.eng.world,w),l.items=l.items.filter(K=>K!==Q)}},2600+y*45)})}if(i.setAttribute("aria-label",e),i.innerHTML=ji(e),Wo(i),bt){i.animate([{opacity:0},{opacity:1}],{duration:400});return}kt(".ch",i).forEach((l,c)=>{l.animate([{transform:"translateY(-120%) rotate(-6deg)",opacity:0},{transform:"translateY(6%) rotate(0deg)",opacity:1,offset:.7},{transform:"translateY(0)",opacity:1}],{duration:640,delay:420+c*42,easing:"cubic-bezier(.2,.8,.3,1)",fill:"backwards"})})}let Un=!1;function ci(e,t,n,i){const o=e._tok=(e._tok||0)+1;for([...e.children].forEach(d=>d.getAnimations().forEach(g=>g.cancel()));e.children.length>1;)e.firstElementChild.remove();const a=e.firstElementChild;a&&(a.classList.remove("incoming"),a.style.clipPath=""),e.insertAdjacentHTML("beforeend",t);const s=e.lastElementChild;s.classList.add("incoming");const r=()=>{e._tok===o&&(a&&a.parentNode&&a.remove(),s.classList.remove("incoming"))},l=()=>{if(e._tok!==o)return;if(bt){s.animate([{opacity:0},{opacity:1}],{duration:350,fill:"backwards"}).onfinish=r;return}const d=n>0?"inset(0 0 0 100%)":"inset(0 100% 0 0)";s.animate([{clipPath:d,transform:"scale(1.06)"},{clipPath:"inset(0 0 0 0)",transform:"scale(1)"}],{duration:1050,delay:i,easing:"cubic-bezier(.7,0,.2,1)",fill:"backwards"}).onfinish=r,a&&a.animate([{clipPath:"inset(0 0 0 0)",transform:"scale(1)"},{clipPath:n>0?"inset(0 100% 0 0)":"inset(0 0 0 100%)",transform:"scale(.96)"}],{duration:1050,delay:i,easing:"cubic-bezier(.7,0,.2,1)",fill:"forwards"})},c=s.tagName==="IMG"?s:s.querySelector("img");c&&!c.complete&&c.decode?Promise.race([c.decode().catch(()=>{}),new Promise(d=>setTimeout(d,600))]).then(l):l()}function Hn(e,t,n){if(e){if(e._v=t,e.getAnimations().forEach(i=>i.cancel()),bt){e.textContent=t;return}e.animate([{opacity:1,transform:"none"},{opacity:0,transform:"translateY(-8px)"}],{duration:260,delay:n,fill:"forwards"}).onfinish=()=>{e._v===t&&(e.textContent=t,e.animate([{opacity:0,transform:"translateY(8px)"},{opacity:1,transform:"none"}],{duration:420,easing:"cubic-bezier(.2,.8,.3,1)",fill:"forwards"}))}}}function Xi(e,t){if(e===Ne||Un)return;Un=!0,setTimeout(()=>{Un=!1},160);const n=Ue[e];Ne=e,document.title="YEKTA, "+n.title+" | "+n.medium,Ts(n.title,t),ci(S(".wb-img",De),Ui(n,"mimg",Po),t,60),kt(".wb-d .dwrap",De).forEach((o,a)=>ci(o,Ji(n,a).replace('loading="lazy"',""),t,180+a*110)),Hn(S(".v-desc",De),n.desc||"",60),bs(n),Hn(S(".v-med",De),n.medium,80),Hn(S(".v-year",De),n.year,140);const i=S(".v-link",De);i&&(i._v=n.link,i.getAnimations().forEach(o=>o.cancel()),i.animate([{opacity:1},{opacity:0}],{duration:220,delay:200,fill:"forwards"}).onfinish=()=>{i._v===n.link&&(i.href=n.link,i.innerHTML=Qi(n.link)+'<span aria-hidden="true">↗</span>',i.animate([{opacity:0},{opacity:1}],{duration:380,fill:"forwards"}))}),Hn(S(".wb-n",De),Mo(e+1),0),$i()}function bn(e){if(Un)return;const t=(Ne+e+wn)%wn;innerWidth<=900&&Ve.scrollTop>0&&Ve.scrollTo({top:0,behavior:bt?"auto":"smooth"}),history.replaceState(history.state,"",Vi(Ue[t].slug)),Xi(t,e),_i()}function Is(e){if(!!ge.includes(Ve)){e!==Ne&&Xi(e,e>Ne?1:-1);return}document.title="YEKTA, "+Ue[e].title+" | "+Ue[e].medium,vs(),De.classList.add("pre"),De.innerHTML=ws(e),Ne=e,Ve.scrollTop=0,rn&&rn.isConnected?ks(rn,S(".wb-img img",De)):S(".wb-main",De).classList.add("rise"),rn=null,Wo(S(".wb-title",De)),Co(!0),$i(),Wt(Ve),requestAnimationFrame(()=>requestAnimationFrame(()=>De.classList.remove("pre")))}function Nt(){ge.includes(Ve)&&(et(Ve),Ne=-1,document.title=Xt,rt&&(rt.stop(),rt=null),setTimeout(()=>Co(!1),380))}const Je=!!document.querySelector("base[data-site]"),Vi=e=>Je?"/work/"+e+"/":"#/work/"+e,Xe=S("#about"),Es=()=>Je?"/about/":"#/about";function Mn(){return Je&&/^\/about\/?$/.test(location.pathname)||location.hash==="#/about"}const ct=S("#articles"),jt=S("#artIn"),_n=e=>Je?e?`/articles/${e}/`:"/articles/":e?`#/articles/${e}`:"#/articles";function ao(){const e=Je&&location.pathname.match(/^\/articles(?:\/([\w-]+))?\/?$/)||location.hash.match(/^#\/articles(?:\/([\w-]+))?\/?$/);return e?e[1]||null:void 0}const Ie=e=>String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"),ui=e=>new Date(e+"T00:00:00Z").toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric",timeZone:"UTC"});function go(e,t,n,i,o,a){return`<img src="articles/${e}/${t}-1600.webp" srcset="articles/${e}/${t}-900.webp 900w, articles/${e}/${t}-1600.webp 1600w" sizes="(max-width:980px) 100vw, 900px" width="${i}" height="${o}" alt="${Ie(n)}"${a?' fetchpriority="high"':' loading="lazy"'} decoding="async">`}let Zn,on=null;function xs(){on&&(on.disconnect(),on=null);const e=jt.querySelector(".art-vid video");if(e){if(e.muted=!0,!("IntersectionObserver"in window)){e.preload="auto",e.play().catch(()=>{});return}on=new IntersectionObserver(t=>{for(const n of t)n.isIntersecting?(e.preload!=="auto"&&(e.preload="auto"),e.play().catch(()=>{})):e.pause()},{root:ct,rootMargin:"600px 0px"}),on.observe(e)}}function Ms(e){if(Zn===e)return;Zn=e;const t=e?un.find(n=>n.slug===e):null;t?(jt.innerHTML=`<article class="art"><a class="art-back" href="${_n(null)}" data-art=""><svg viewBox="0 0 26 10" aria-hidden="true"><path d="M25 5H2M6 1L2 5l4 4"/></svg>All articles</a>
<figure class="art-cover">${go(t.slug,t.cover.n,t.cover.alt,1600,640,!0)}</figure>
<header class="art-top"><span class="art-date">${ui(t.date)}</span><h2 class="art-t" id="artTitle">${Ie(t.title)}</h2></header>
<p class="art-lead">${Ie(t.intro)}</p>
${t.sections.map(n=>`<section class="art-sec">${n.h?`<h3>${Ie(n.h)}</h3>`:""}${n.n?`<figure>${go(t.slug,n.n,n.alt,1600,n.ih||900,!1)}</figure>`:""}${n.yt?`<figure class="art-yt"><iframe src="https://www.youtube-nocookie.com/embed/${n.yt}?rel=0&modestbranding=1&playsinline=1&iv_load_policy=3&color=white" title="${Ie(n.alt||t.title)}" loading="lazy" allow="autoplay; fullscreen; encrypted-media; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></figure>`:""}${n.t?`<p>${Ie(n.t)}</p>`:""}${n.link?`<a class="art-read art-cta" href="${n.link.href}"${n.link.href.startsWith("/music/")?" data-music":""}>${Ie(n.link.label)}</a>`:""}</section>`).join("")}
${t.video?`<section class="art-sec art-vid"><figure style="aspect-ratio:${t.video.w}/${t.video.h}"><video src="articles/${t.slug}/${t.video.src}" poster="articles/${t.slug}/${t.video.poster}" width="${t.video.w}" height="${t.video.h}" muted loop playsinline preload="none" disablepictureinpicture aria-label="${Ie(t.video.alt)}"></video></figure></section>`:""}
<p class="art-sign">${Ie(t.sign)}</p><nav class="art-follow" aria-label="Follow YEKTA"><p class="art-follow-k">Follow</p><div class="about-links">${Yo.map(n=>`<a href="${n[1]}" target="_blank" rel="noopener noreferrer"><span>${n[0]}</span><svg class="knot" viewBox="0 0 120 16" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M-6 11 H46 C54 11 62 3 58 1.5 C54 0 49 9 57 11 C62 12.5 66 11 72 11 H126"/></svg></a>`).join("")}</div></nav>${Ss(t.slug)}</article>`,Qt(jt),xs()):jt.innerHTML=`<h2 class="art-h" id="artTitle">Articles</h2><div class="art-list">${un.map((n,i)=>`<a class="art-card" href="${_n(n.slug)}" data-art="${n.slug}"><figure>${go(n.slug,n.cover.n,n.cover.alt,1600,640,i===0)}</figure><div class="art-meta"><span class="art-date">${ui(n.date)}</span><h3>${Ie(n.title)}</h3><p>${Ie(n.excerpt)}</p><span class="art-read">Read</span></div></a>`).join("")}</div>`,ct.scrollTop=0}const fo={};let hn=null;function Ss(e){const t=un.find(o=>o.slug===e),n=t&&t.ia?Qn.find(o=>o.slug===t.ia):null;if(!fo[e]){const o=Ue.map((a,s)=>s);for(let a=o.length-1;a>0;a--){const s=Math.floor(Math.random()*(a+1));[o[a],o[s]]=[o[s],o[a]]}fo[e]=o.slice(0,n?2:3)}return`<section class="art-sec art-more"><h3>More works</h3><div class="ia-grid">${n?`<button type="button" class="pin ia-tile" data-ia="${n.slug}" style="--k:0" aria-label="Open ${Ie(n.title)}"><img class="im media" src="${n.img}-960.webp" srcset="${n.img}-480.webp 480w, ${n.img}-960.webp 960w" sizes="(max-width:700px) 33vw, 320px" alt="YEKTA, ${Ie(n.title)}. Interactive work by Hossein Yektapour" loading="lazy" decoding="async"><span class="ia-cap"><b>${Ie(n.title)}</b><i>Interactive</i></span></button>`:""}${fo[e].map((o,a)=>{a+=n?1:0;const s=Ue[o],r=s.srcset.split(", "),l=r[1]?r[1].split(" ")[0]:s.src;return`<button type="button" class="pin ia-tile" data-w="${o}" style="--k:${a}" aria-label="Open ${Ie(s.title)}"><img class="im media" src="${l}" srcset="${r.slice(0,2).join(", ")}" sizes="(max-width:700px) 33vw, 320px" alt="${Ie(s.alt)}" loading="lazy" decoding="async"><span class="ia-cap"><b>${Ie(s.title)}</b><i>${Ie(s.year)}</i></span></button>`}).join("")}</div></section>`}function Ys(e){const t=e?un.find(n=>n.slug===e):null;if(document.title=t?t.title+" | YEKTA":"Articles | YEKTA",Ms(t?e:null),ge.includes(ct)||Wt(ct),hn&&t&&hn.slug===e){const n=hn.top;hn=null,requestAnimationFrame(()=>{ct.scrollTop=n})}}function Wn(){if(ge.includes(ct)){{const e=jt.querySelector(".art-vid video");e&&e.pause()}et(ct),Zn=void 0,Ne<0&&(document.title=Xt)}}function No(e){const t=(history.state&&history.state.d||0)+1;history.pushState({d:t},"",_n(e||null)),at()}S(".close",ct).addEventListener("click",()=>pt());jt.addEventListener("click",e=>{const t=e.target.closest("a[data-music]");if(t&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey){e.preventDefault(),Ko((t.getAttribute("href").match(/music\/([\w-]+)/)||[])[1]||"");return}const n=e.target.closest("[data-ia]");if(n){lo(n.dataset.ia,!0);return}const i=e.target.closest("[data-w]");if(i){const a=Zn;hn=a?{slug:a,top:ct.scrollTop}:null,ro(+i.dataset.w,i.querySelector("img"),!0);return}const o=e.target.closest("a[data-art]");!o||e.metaKey||e.ctrlKey||e.shiftKey||(e.preventDefault(),No(o.dataset.art||null))});function so(){const e=Je&&location.pathname.match(/^\/work\/([\w-]+)\/?$/)||location.hash.match(/^#\/work\/([\w-]+)/);return e?e[1]:null}let pi=location.pathname;function _i(){setTimeout(()=>{const e=location.pathname;if(e!==pi&&(pi=e,e!=="/"))try{window.goatcounter&&window.goatcounter.count&&window.goatcounter.count({path:e,title:document.title})}catch{}},400)}function at(){_i(),Rt()||zs();const e=so(),t=e?Ue.findIndex(n=>n.slug===e):-1;{const n=ho();if(n!==void 0){Nt(),an(),Wn(),yi(),Rs(n);return}}if(Fs(),Sn()){Nt(),an(),Wn(),Ps();return}if(yi(),Rt()){Nt(),an(),Wn(),Ns();return}{const n=ao();if(n!==void 0){Nt(),an(),Ys(n);return}}if(Wn(),Mn()){Nt(),Ls();return}an(),t>=0?Is(t):Nt()}function Bs(){if(Mn())return;const e=(history.state&&history.state.d||0)+1;history.pushState({d:e},"",Es()),at()}function Zi(){const e=S(".about-in",Xe);let t=1;Xe.style.setProperty("--af",1);for(let n=0;n<14&&e.scrollHeight>Xe.clientHeight+1;n++)t*=.94,Xe.style.setProperty("--af",t.toFixed(3))}window.addEventListener("resize",()=>{ge.includes(Xe)&&Zi()});function Ls(){ge.includes(Xe)||(document.title="About | YEKTA",Wt(Xe),Zi(),ea.start())}function an(){ge.includes(Xe)&&(et(Xe),ea.stop(),Ne<0&&(document.title=Xt))}S(".close",Xe).addEventListener("click",()=>pt());S("#aboutLinks").innerHTML=Yo.map(e=>`<a href="${e[1]}" target="_blank" rel="noopener noreferrer"><span>${e[0]}</span><svg class="knot" viewBox="0 0 120 16" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M-6 11 H46 C54 11 62 3 58 1.5 C54 0 49 9 57 11 C62 12.5 66 11 72 11 H126"/></svg></a>`).join("");const ea=(()=>{const e=S("#pfp");let t=null,n=null,i=0,o=0,a=0,s=null,r=null,l=!1;const c=6,d=new Float32Array(c*4).fill(-10),g=new Float64Array(c).fill(-1e9);let p=0,k=-9,y=-9,f=0,v=0,A=0,F=0,L=0;const ae=4,le=2.2,Z=`attribute vec3 aP;attribute vec3 aN;attribute vec2 aB;
uniform float uIn,uT,uSz;uniform vec2 uRot;uniform vec4 uI[${c}];
varying float vA;varying float vG;
float h(float x){return fract(sin(x*127.1+11.7)*43758.5453);}
void main(){
  float r=aB.y;
  vec3 p=vec3(aP.x-.5,.5-aP.y,aP.z*.2-.1);
  float k=clamp((uIn-r*.9)/1.6,0.,1.);k=1.-pow(1.-k,3.);
  vec3 sc=normalize(vec3(h(r*1.3)-.5,h(r*7.1)-.5,h(r*3.7)-.5)+1e-3)*(.55+h(r*9.3)*.7);
  sc.xy*=1.15;
  p=mix(sc,p,k);
  p.x+=sin(uT*.6+r*40.)*.0012;p.y+=cos(uT*.5+r*31.)*.0012;
  float gl=0.,gap=0.;
  for(int i=0;i<${c};i++){
    vec4 I=uI[i];float a=I.z;
    if(a<0.||a>2.6)continue;
    vec2 d=aP.xy-I.xy;float dist=length(d);float R=.15+.03*h(I.w*5.);
    if(dist>R)continue;
    float ang=atan(d.y,d.x)+.22*sin(dist*48.+I.w*17.)+.08*sin(dist*140.+I.w*5.);
    float K=9.+floor(h(I.w*3.)*5.);
    float sa=(ang/6.28318+.5)*K+h(I.w*2.)*K;float si=floor(sa);float sf=fract(sa);
    float rw=.03+.022*h(si*1.7+I.w);float rr=max(dist-.006,0.)/rw;float ri=floor(rr);float rf=fract(rr);
    float id=h(si*13.1+ri*7.7+I.w*91.);
    float env=smoothstep(0.,.05,a)*(1.-smoothstep(.45,2.4,a));
    float fall=1.-dist/R;
    float amp=env*(.3+.7*fall);
    vec2 dir=d/max(dist,1e-4);
    float push=amp*(.0012+.0035*id)*(1.+ri*.2);
    p.xy+=vec2(dir.x,-dir.y)*push;
    p.z+=amp*(id-.5)*.022;
    float sd=min(sf,1.-sf)*dist*6.28318/K;
    float rd=ri>0.?min(rf,1.-rf)*rw:1.;
    float e=1.-smoothstep(.0,.0045,min(sd,rd));
    gl=max(gl,e*env*fall);
    gap=max(gap,(1.-smoothstep(.0,.012,dist))*env);
  }
  float cy=cos(uRot.x),sy=sin(uRot.x),cp=cos(uRot.y),sp=sin(uRot.y);
  p=vec3(cy*p.x+sy*p.z,p.y,-sy*p.x+cy*p.z);
  p=vec3(p.x,cp*p.y-sp*p.z,sp*p.y+cp*p.z);
  vec3 nn=normalize(vec3(aN.x,-aN.y,aN.z)+1e-4);
  nn=vec3(cy*nn.x+sy*nn.z,nn.y,-sy*nn.x+cy*nn.z);
  nn=vec3(nn.x,cp*nn.y-sp*nn.z,sp*nn.y+cp*nn.z);
  float w=${le.toFixed(2)}-p.z;
  gl_Position=vec4(p.xy*${ae.toFixed(2)}/w,0.,1.);
  float lit=.5+.5*max(dot(nn,normalize(vec3(-.45,.5,.75))),0.);
  gl_PointSize=uSz*(${le.toFixed(2)}/w)*(1.+gl*.3);
  vA=(.3+.7*aB.x)*lit*(.25+.75*k)*(1.-gap)*smoothstep(1.,.8,aP.y)+gl*.6;vG=gl;
}`,w=`precision mediump float;varying float vA;varying float vG;
void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;float a=vA*smoothstep(.5,.15,d);gl_FragColor=vec4(vec3(.93,.915,.89)*a+vG*a*.08,a);}`,Q=`attribute vec4 aL;uniform vec4 uI[${c}];uniform vec2 uRot;uniform float uZ[${c}];varying float vA;
void main(){
  int s=int(aL.w+.5);vec4 I=uI[0];float zz=uZ[0];
  for(int i=0;i<${c};i++){if(i==s){I=uI[i];zz=uZ[i];}}
  float a=I.z;float grow=clamp(a/.16,0.,1.);
  float env=smoothstep(0.,.03,a)*(1.-smoothstep(.35,2.2,a));
  vA=a<0.?0.:env*step(aL.z,grow)*(.95-.45*aL.z);
  vec3 p=vec3(aL.x-.5,.5-aL.y,zz*.2-.1+.012);
  float cy=cos(uRot.x),sy=sin(uRot.x),cp=cos(uRot.y),sp=sin(uRot.y);
  p=vec3(cy*p.x+sy*p.z,p.y,-sy*p.x+cy*p.z);
  p=vec3(p.x,cp*p.y-sp*p.z,sp*p.y+cp*p.z);
  float w=${le.toFixed(2)}-p.z;gl_Position=vec4(p.xy*${ae.toFixed(2)}/w,0.,1.);
}`,K="precision mediump float;varying float vA;void main(){if(vA<=.002)discard;gl_FragColor=vec4(vec3(.95,.94,.92)*vA,vA);}";let q=null,be=null,se=0;const He=Array.from({length:c},()=>[]),Ke=new Float32Array(c);let C=null,Ee=null;const ye=(I,x)=>{if(!Ee)return!1;const W=96,O=I*W|0,M=x*W|0;if(O<1||M<1||O>=W-1||M>=W-1)return!1;let ie=0;for(let qe=-1;qe<=1;qe++)for(let re=-1;re<=1;re++)ie+=Ee[(M+qe)*W+O+re];return ie>=5},de=(I,x)=>I+Math.random()*(x-I);function Qe(I,x,W){const O=[],M=de(.12,.18),ie=8+Math.floor(Math.random()*5),qe=Math.random()*6.283,re=[],ke=(oe,fe,V,Te,xe,ve)=>{ye(oe,fe)&&ye(Te,xe)&&O.push(oe,fe,V,W,Te,xe,ve,W)};for(let oe=0;oe<ie;oe++){let fe=qe+oe/ie*6.283+de(-.22,.22),V=.004,Te=I+Math.cos(fe)*V,xe=x+Math.sin(fe)*V;const ve=M*de(.55,1),G=[[Te,xe,V]];for(;V<ve;){const Se=de(.012,.024);V+=Se,fe+=de(-.13,.13);const Vt=I+Math.cos(fe)*V,Pt=x+Math.sin(fe)*V;if(ke(Te,xe,(V-Se)/M,Vt,Pt,V/M),Te=Vt,xe=Pt,G.push([Te,xe,V]),Math.random()<.12&&V<ve*.8){let _t=fe+(Math.random()<.5?-1:1)*de(.3,.6),mt=Te,Zt=xe,en=V;for(let Yn=0;Yn<3;Yn++){const Ct=de(.01,.02),Le=mt+Math.cos(_t)*Ct,We=Zt+Math.sin(_t)*Ct;ke(mt,Zt,en/M,Le,We,(en+Ct)/M),en+=Ct,mt=Le,Zt=We,_t+=de(-.2,.2)}}}re.push(G)}const ee=(oe,fe)=>{for(const V of oe)if(V[2]>=fe)return V;return null};for(const oe of[M*de(.18,.26),M*de(.4,.52),M*de(.66,.8)])for(let fe=0;fe<ie;fe++){if(Math.random()<.3)continue;const V=ee(re[fe],oe),Te=ee(re[(fe+1)%ie],oe);if(!V||!Te)continue;const xe=(V[0]+Te[0])/2,ve=(V[1]+Te[1])/2,G=I+(xe-I)*.9,Se=x+(ve-x)*.9;ke(V[0],V[1],oe/M,G,Se,oe/M),ke(G,Se,oe/M,Te[0],Te[1],oe/M)}return O}function ze(I,x){if(!C)return .5;const W=48,O=Math.min(W-1,Math.max(0,I*W|0)),M=Math.min(W-1,Math.max(0,x*W|0));return C[M*W+O]}function Ae(){const I=[].concat(...He);se=I.length/4,t.bindBuffer(t.ARRAY_BUFFER,be),t.bufferData(t.ARRAY_BUFFER,new Float32Array(I.length?I:[0,0,0,0]),t.DYNAMIC_DRAW)}function X(){return s||(s=fetch("about.json").then(I=>I.json()).then(I=>{const x=Uint8Array.from(atob(I.b),G=>G.charCodeAt(0)).buffer;i=I.n;const W=new Uint16Array(x,0,i),O=new Uint16Array(x,i*2,i),M=new Uint8Array(x,i*4,i),ie=new Int8Array(x,i*5,i),qe=new Int8Array(x,i*6,i),re=new Int8Array(x,i*7,i),ke=new Uint8Array(x,i*8,i),ee=new Float32Array(i*3),oe=new Float32Array(i*3),fe=new Float32Array(i*2);for(let G=0;G<i;G++)ee[G*3]=W[G]/65535,ee[G*3+1]=O[G]/65535,ee[G*3+2]=M[G]/255,oe[G*3]=ie[G]/127,oe[G*3+1]=qe[G]/127,oe[G*3+2]=re[G]/127,fe[G*2]=ke[G]/255,fe[G*2+1]=Math.random();r={P:ee,N:oe,B:fe};const V=48,Te=new Float32Array(V*V),xe=new Float32Array(V*V);for(let G=0;G<i;G++){const Se=Math.min(V-1,ee[G*3]*V|0)+Math.min(V-1,ee[G*3+1]*V|0)*V;Te[Se]+=ee[G*3+2],xe[Se]++}C=Te.map((G,Se)=>xe[Se]?G/xe[Se]:0);const ve=96;Ee=new Uint16Array(ve*ve);for(let G=0;G<i;G++)Ee[Math.min(ve-1,ee[G*3]*ve|0)+Math.min(ve-1,ee[G*3+1]*ve|0)*ve]++}).catch(()=>{s=null}),s)}function J(){if(t)return!0;if(t=e.getContext("webgl",{alpha:!0,antialias:!1,premultipliedAlpha:!0}),!t)return!1;const I=(O,M)=>{const ie=t.createShader(O);return t.shaderSource(ie,M),t.compileShader(ie),ie};if(n=t.createProgram(),t.attachShader(n,I(t.VERTEX_SHADER,Z)),t.attachShader(n,I(t.FRAGMENT_SHADER,w)),t.linkProgram(n),!t.getProgramParameter(n,t.LINK_STATUS))return t=null,!1;t.useProgram(n);const x=[],W=(O,M,ie)=>{const qe=t.createBuffer();t.bindBuffer(t.ARRAY_BUFFER,qe),t.bufferData(t.ARRAY_BUFFER,M,t.STATIC_DRAW),x.push([qe,t.getAttribLocation(n,O),ie])};return W("aP",r.P,3),W("aN",r.N,3),W("aB",r.B,2),n.pb=x,n.u={In:t.getUniformLocation(n,"uIn"),T:t.getUniformLocation(n,"uT"),Sz:t.getUniformLocation(n,"uSz"),Rot:t.getUniformLocation(n,"uRot"),I:t.getUniformLocation(n,"uI")},q=t.createProgram(),t.attachShader(q,I(t.VERTEX_SHADER,Q)),t.attachShader(q,I(t.FRAGMENT_SHADER,K)),t.linkProgram(q),t.getProgramParameter(q,t.LINK_STATUS)?(q.u={I:t.getUniformLocation(q,"uI"),Rot:t.getUniformLocation(q,"uRot"),Z:t.getUniformLocation(q,"uZ")},q.a=t.getAttribLocation(q,"aL"),be=t.createBuffer(),Ae()):q=null,n.locs=["aP","aN","aB"].map(O=>t.getAttribLocation(n,O)),n.bufs=[],t.disable(t.DEPTH_TEST),t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE),!0}function Y(){const I=Math.min(2,devicePixelRatio||1),x=e.clientWidth||1;e.width=Math.round(x*I),e.height=Math.round(x*I),t&&t.viewport(0,0,e.width,e.height)}function ce(){if(o=requestAnimationFrame(ce),!t||l)return;const I=performance.now(),x=(I-a)/1e3,W=bt?0:1;v+=(F+Math.sin(x*.23)*.1*W-v)*.05,A+=(L+Math.sin(x*.17)*.04*W-A)*.05;for(let O=0;O<c;O++)d[O*4+2]=g[O]<0?-10:(I-g[O])/1e3*(bt?1.6:1);t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),t.useProgram(n);for(const[O,M,ie]of n.pb)t.bindBuffer(t.ARRAY_BUFFER,O),t.enableVertexAttribArray(M),t.vertexAttribPointer(M,ie,t.FLOAT,!1,0,0);t.uniform1f(n.u.In,bt?99:x),t.uniform1f(n.u.T,x*W),t.uniform1f(n.u.Sz,Math.max(1.4,e.width/380)),t.uniform2f(n.u.Rot,v,A),t.uniform4fv(n.u.I,d),t.drawArrays(t.POINTS,0,i);for(const[,O]of n.pb)t.disableVertexAttribArray(O);q&&se&&(t.useProgram(q),t.bindBuffer(t.ARRAY_BUFFER,be),t.enableVertexAttribArray(q.a),t.vertexAttribPointer(q.a,4,t.FLOAT,!1,0,0),t.uniform4fv(q.u.I,d),t.uniform2f(q.u.Rot,v,A),t.uniform1fv(q.u.Z,Ke),t.drawArrays(t.LINES,0,se),t.disableVertexAttribArray(q.a))}function ne(I){if(!b.on||!b.ctx)return;const x=b.ctx,W=x.currentTime;for(const O of[2900+Math.random()*900,4700+Math.random()*1200]){const M=x.createOscillator(),ie=x.createGain();M.type="sine",M.frequency.value=O,ie.gain.setValueAtTime(0,W),ie.gain.linearRampToValueAtTime(.022*I,W+.003),ie.gain.exponentialRampToValueAtTime(1e-4,W+.22),M.connect(ie),ie.connect(b.master),M.start(W),M.stop(W+.25)}}function ue(I){const x=e.getBoundingClientRect(),W=(I.clientX-x.left)/x.width*2-1,O=1-(I.clientY-x.top)/x.height*2,M=(le-.02)/ae;return[W*M+.5,.5-O*M]}function _(I,x,W){const O=performance.now();if(!W){const M=Math.hypot(I-k,x-y);if(M<.075&&!(O-f>650&&M>.02))return}ye(I,x)&&(k=I,y=x,f=O,d[p*4]=I,d[p*4+1]=x,d[p*4+3]=Math.random()*100,g[p]=O,Ke[p]=ze(I,x),q&&(He[p]=Qe(I,x,p),Ae()),p=(p+1)%c,ne(W?1:.6))}return e.addEventListener("pointerdown",I=>{const[x,W]=ue(I);_(x,W,!0)},{passive:!0}),e.addEventListener("pointermove",I=>{const[x,W]=ue(I);_(x,W,!1)},{passive:!0}),window.addEventListener("pointermove",I=>{o&&(F=(I.clientX/innerWidth-.5)*.4,L=(I.clientY/innerHeight-.5)*.22)},{passive:!0}),window.addEventListener("resize",()=>{o&&Y()}),e.addEventListener("webglcontextlost",I=>{I.preventDefault(),l=!0,e.style.visibility="hidden"}),e.addEventListener("webglcontextrestored",()=>{t=null,l=!1,J(),Y(),e.style.visibility=""}),{start(){X().then(()=>{if(!(!r||!ge.includes(Xe))&&J()){Y(),g.fill(-1e9);for(const I of He)I.length=0;q&&Ae(),k=y=-9,a=performance.now(),cancelAnimationFrame(o),o=requestAnimationFrame(ce)}})},stop(){setTimeout(()=>{ge.includes(Xe)||(cancelAnimationFrame(o),o=0)},700)}}})();function ro(e,t,n){const i=(history.state&&history.state.d||0)+1;rn=t||null,history.pushState(n?{d:i,art:1}:{d:i},"",Vi(Ue[e].slug)),at()}function pt(e){if(history.state&&history.state.art&&Ne>=0){history.back(),e&&setTimeout(e,650);return}const t=history.state&&history.state.d||0;t>0?history.go(-t):(history.replaceState({d:0},"",Je?"/":location.pathname+location.search),at()),e&&setTimeout(e,650)}window.addEventListener("popstate",at);window.addEventListener("hashchange",at);De.addEventListener("click",e=>{if(e.target.closest(".wb-next")){bn(1);return}if(e.target.closest(".wb-prev")){bn(-1);return}if(e.target.closest(".wb-x")){pt();return}const t=e.target.closest(".wb-world a");if(t){if(e.metaKey||e.ctrlKey||e.shiftKey)return;if(e.preventDefault(),t.dataset.read)No(t.dataset.read);else if(t.dataset.play)lo(t.dataset.play,!0);else{const[i,o]=t.dataset.listen.split("/");Ko(i,+o)}return}if(e.target.closest(".wb-theme")){Vn=we.dataset.theme==="light"?"dark":"light";try{localStorage.setItem("yekta_theme",Vn)}catch{}Co(!0);return}e.target.closest(".wb-back")&&(e.preventDefault(),pt(()=>gt.scrollTo("#works",{duration:1.6})))});window.addEventListener("keydown",e=>{!ge.includes(Ve)||ge[ge.length-1]!==Ve||(e.key==="ArrowRight"?bn(1):e.key==="ArrowLeft"&&bn(-1))});{let e=0,t=0;Ve.addEventListener("touchstart",n=>{e=n.touches[0].clientX,t=n.touches[0].clientY},{passive:!0}),Ve.addEventListener("touchend",n=>{const i=n.changedTouches[0],o=i.clientX-e,a=i.clientY-t;Math.abs(o)>70&&Math.abs(o)>Math.abs(a)*1.6&&bn(o<0?1:-1)},{passive:!0})}S("#wlist").addEventListener("click",e=>{const t=e.target.closest("a");t&&(e.preventDefault(),ro(+t.dataset.i,null))});const Ds=()=>Ue.map((e,t)=>`<button type="button" class="pin" data-i="${t}" style="aspect-ratio:${e.w}/${e.h};--k:${t};${Ha(e)}" aria-label="Open ${e.title}">${Fa(e,Ra.pin)}</button>`).join(""),kn=S("#interactive"),yo=S("#iaGrid");let mi=!1;S(".close",kn).addEventListener("click",()=>pt());const zo=e=>Je?e?`/interactive/${e}/`:"/interactive/":e?`#/interactive/${e}`:"#/interactive";function ho(){const e=Je&&location.pathname.match(/^\/interactive(?:\/([\w-]+))?\/?$/)||location.hash.match(/^#\/interactive(?:\/([\w-]+))?\/?$/);return e?e[1]||null:void 0}let Mt=null;function lo(e,t){const n=(history.state&&history.state.d||0)+1;history.pushState(t?{d:n,ia:1}:{d:n},"",zo(e||null)),at()}function Rs(e){const t=e?Qn.find(n=>n.slug===e):null;Hs(),t?(Mt!==t.slug&&(Mt=t.slug,Oo(t)),document.title=`${t.title} | Interactive | YEKTA`):(Mt&&(Mt=null,et(ut)),document.title="Interactive | YEKTA")}function Fs(){Mt&&(Mt=null,et(ut)),ge.includes(kn)&&(et(kn),Ne<0&&(document.title=Xt))}function ta(){if(history.state&&history.state.ia){history.back();return}history.replaceState({d:history.state&&history.state.d||0},"",zo(null)),at()}function Hs(){mi||(mi=!0,yo.innerHTML=Qn.map((e,t)=>`<button type="button" class="pin ia-tile" data-i="${t}" style="--k:${t}" aria-label="Open ${e.title}"><img class="im media" src="${e.img}-960.webp" srcset="${e.img}-480.webp 480w, ${e.img}-960.webp 960w" sizes="(max-width:700px) 50vw, 380px" width="${e.w}" height="${e.h}" alt="YEKTA, ${e.title}. Interactive work by Hossein Yektapour" decoding="async"><span class="ia-cap"><b>${e.title}</b><i>Interactive</i></span></button>`).join(""),kt(".pin",yo).forEach(e=>e.addEventListener("click",()=>lo(Qn[+e.dataset.i].slug,!0))),Qt(yo)),Wt(kn)}const vn=S("#tools"),gi=S("#toolGrid");let fi=!1;const Ws=()=>Je?"/tools/":"#/tools";function Sn(){return Je&&/^\/tools\/?$/.test(location.pathname)||/^#\/tools\/?$/.test(location.hash)}function Ps(){fi||(fi=!0,gi.innerHTML=fa.map((e,t)=>`<a class="pin ia-tile" href="/tools/${e.slug}/" style="--k:${t}" aria-label="Open ${e.title}"><img class="im media" src="${e.img}-960.webp${e.v?"?v="+e.v:""}" srcset="${e.img}-480.webp${e.v?"?v="+e.v:""} 480w, ${e.img}-960.webp${e.v?"?v="+e.v:""} 960w" sizes="(max-width:700px) 50vw, 380px" width="${e.w}" height="${e.h}" alt="${e.title}, a free tool by YEKTA" decoding="async"><span class="ia-cap"><b>${e.title}</b><i>${e.kind}</i></span></a>`).join(""),Qt(gi)),Wt(vn),document.title="Tools | YEKTA"}function yi(){ge.includes(vn)&&(et(vn),Ne<0&&(document.title=Xt))}function Cs(){if(Sn())return;const e=(history.state&&history.state.d||0)+1;history.pushState({d:e},"",Ws()),at()}S(".close",vn).addEventListener("click",()=>pt());const eo={"the-red-thread":"The Red Thread","late-hours":"late hours"},qo=(e="")=>(Je?"/music/":"#/music")+(e?Je?e+"/":"/"+e:"");let Dt=!1,Jn=0;function na(){const e=Je&&location.pathname.match(/^\/music(?:\/([\w-]+))?\/?$/)||location.hash.match(/^#\/music(?:\/([\w-]+))?\/?$/);return e?eo[e[1]]?e[1]:"":void 0}const Rt=()=>na()!==void 0,oa=e=>{document.title=(eo[e]?eo[e]+" | ":"")+"Music | YEKTA"};function Ns(){if(Dt)return;Dt=!0;const e=na();Oo({title:"Music by YEKTA",src:"/music/player/"+(e?"#"+e+(Jn?"/"+Jn:""):"")}),Jn=0,oa(e)}function zs(){Dt&&(Dt=!1,et(ut),Ne<0&&(document.title=Xt))}function Ko(e="",t=0){if(Rt())return;Jn=t;const n=(history.state&&history.state.d||0)+1;history.pushState({d:n},"",qo(e)),at()}window.addEventListener("message",e=>{const t=e.origin===location.origin&&e.data&&e.data.yektaAlbum;!t||!Dt||!eo[t]||(history.replaceState(history.state,"",qo(t)),oa(t))});const So=S("#videos"),wo=S("#vGrid"),wi=S("[data-go=videos]",Gt);let to=[],bi=!1;S(".close",So).addEventListener("click",()=>et(So));fetch("yt/videos.json",{cache:"no-cache"}).then(e=>e.ok?e.json():null).then(e=>{to=e&&Array.isArray(e.items)?e.items.filter(t=>t&&/^[\w-]{6,20}$/.test(t.id)&&("vtab"in t?t.vtab===!0:!t.short&&!t.live&&String(t.title||"").trim().toLowerCase()!=="overthink(paint)ing")).map(t=>({...t,title:String(t.title||"").replace(/\s+[\u2013\u2014-]\s+/g," | ")})):[],to.length&&wi&&(wi.hidden=!1)}).catch(()=>{});const qs=e=>{const t=new Date(e);return isNaN(t)?"":t.toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"})};function Ks(){bi||(bi=!0,wo.innerHTML=to.map((e,t)=>`<button type="button" class="pin v-tile${e.short?" v-short":""}" data-v="${t}" style="--k:${t}" aria-label="Play ${Ie(e.title)}"><img class="im media" src="yt/thumbs/${e.id}.jpg" alt="${Ie(e.title)}" loading="lazy" decoding="async"><span class="v-play" aria-hidden="true"></span><span class="ia-cap v-cap"><b>${Ie(e.title)}</b><i>${qs(e.published)}</i></span></button>`).join(""),kt("[data-v]",wo).forEach(e=>e.addEventListener("click",()=>{const t=to[+e.dataset.v];Oo({title:t.title,video:1,src:`https://www.youtube-nocookie.com/embed/${t.id}?autoplay=1&rel=0&modestbranding=1&playsinline=1&iv_load_policy=3&color=white`})})),Qt(wo)),Wt(So)}function Oo(e){if(xo.innerHTML="",In=!0,pe.on&&En(!1),b.ctx)try{io(!1,0,0),Ho(0)}catch{}const t=document.createElement("iframe");t.title=e.title,t.allow=e.video?"autoplay; fullscreen; encrypted-media; picture-in-picture":"autoplay; microphone",e.video&&(t.allowFullscreen=!0,t.referrerPolicy="strict-origin-when-cross-origin"),t.src=e.src,xo.appendChild(t),Wt(ut)}Gt.addEventListener("click",e=>{const t=e.target.closest("[data-go]");if(!t)return;const n=t.dataset.go;n==="works"?gt.scrollTo("#works",{duration:1.8}):n==="interactive"?lo(null):n==="tools"?Cs():n==="music"?Ko():n==="videos"?Ks():n==="about"?Bs():n==="articles"?No(null):n==="contact"&&gt.scrollTo("#contact",{duration:2})});let Ft={start(){},update(){},render(){},skip(){}};function Os(e){const t=document.getElementById("hands"),n=document.getElementById("sel"),i=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;let o=null;try{o=t.getContext("webgl",{alpha:!0,premultipliedAlpha:!0,antialias:!1,powerPreference:"low-power"})}catch{}if(!o||i)return t.style.display="none",{start(){Xn(te*.5,me*.45)},update(){},render(){}};const a=(h,u)=>[h[0]*u[0]+h[1]*u[3]+h[2]*u[6],h[0]*u[1]+h[1]*u[4]+h[2]*u[7],h[0]*u[2]+h[1]*u[5]+h[2]*u[8],h[3]*u[0]+h[4]*u[3]+h[5]*u[6],h[3]*u[1]+h[4]*u[4]+h[5]*u[7],h[3]*u[2]+h[4]*u[5]+h[5]*u[8],h[6]*u[0]+h[7]*u[3]+h[8]*u[6],h[6]*u[1]+h[7]*u[4]+h[8]*u[7],h[6]*u[2]+h[7]*u[5]+h[8]*u[8],h[0]*u[9]+h[1]*u[10]+h[2]*u[11]+h[9],h[3]*u[9]+h[4]*u[10]+h[5]*u[11]+h[10],h[6]*u[9]+h[7]*u[10]+h[8]*u[11]+h[11]],s=h=>{const u=Math.cos(h),E=Math.sin(h);return[1,0,0,0,u,-E,0,E,u,0,0,0]},r=h=>{const u=Math.cos(h),E=Math.sin(h);return[u,0,E,0,1,0,-E,0,u,0,0,0]},l=(h,u,E,m)=>[h[0]*u+h[1]*E+h[2]*m+h[9],h[3]*u+h[4]*E+h[5]*m+h[10],h[6]*u+h[7]*E+h[8]*m+h[11]],c=(h,u,E)=>h<u?u:h>E?E:h,d=(h,u,E)=>h+(u-h)*E,g=h=>(h=c(h,0,1),h<.5?4*h*h*h:1-Math.pow(-2*h+2,3)/2),p=h=>1-Math.pow(1-c(h,0,1),3),k=h=>(h=c(h,0,1),h*h*h);let y=20261009;const f=()=>{y|=0,y=y+1831565813|0;let h=Math.imul(y^y>>>15,1|y);return h=h+Math.imul(h^h>>>7,61|h)^h,((h^h>>>14)>>>0)/4294967296},v=wa,A=v.n,F=h=>[h[0],h[1],h[2],h[4],h[5],h[6],h[8],h[9],h[10],h[3],h[7],h[11]],L=v.lrel.map(F),ae=v.ib.map(F),le=F(v.wb0),Z=F(v.hm),w=v.par,Q=e,K=new Int16Array(Q,0,A*3),q=new Int8Array(Q,A*6,A*3),be=new Uint8Array(Q,A*9,A*4),se=new Uint8Array(Q,A*13,A*4),He=new Uint8Array(Q,A*17,A),Ke=[];for(let E=0;E<2600;E++){const m=Math.pow(f(),1.5)*3.4,T=f()*6.283,N=Math.cos(T),z=Math.sin(T),U=Math.min(1,m/1.5),j=f()<.15,st=j?Math.sqrt(f()):1;Ke.push([N*(.29+.08*U)*st,-.17-m,z*(.21+.06*U)*st,N,0,z,Math.pow(1-m/3.4,1.25)*(j?.45:1)*(m<.12?.55+m/.12*.45:1)])}const C=A+Ke.length,Ee=new Float32Array(C*3),ye=new Float32Array(C*3),de=new Uint8Array(C*4),Qe=new Float32Array(C*4),ze=new Float32Array(C),Ae=new Float32Array(C*3);{const h=Array.from({length:C},(u,E)=>E);for(let u=C-1;u>0;u--){const E=Math.floor(f()*(u+1)),m=h[u];h[u]=h[E],h[E]=m}h.forEach((u,E)=>{if(u<A){for(let m=0;m<3;m++)Ee[E*3+m]=v.wr[m]+K[u*3+m]/32767*.25,ye[E*3+m]=q[u*3+m]/127;for(let m=0;m<4;m++)de[E*4+m]=be[u*4+m],Qe[E*4+m]=se[u*4+m]/255;ze[E]=He[u]?.45:1}else{const m=Ke[u-A];Ee[E*3]=m[0],Ee[E*3+1]=m[1],Ee[E*3+2]=m[2],ye[E*3]=m[3],ye[E*3+1]=m[4],ye[E*3+2]=m[5],de[E*4]=255,Qe[E*4]=1,ze[E]=m[6]}Ae[E*3]=f()*6.283,Ae[E*3+1]=f()*6.283,Ae[E*3+2]=f()*6.283})}const X=new Float32Array(C*2);for(let h=0;h<C*2;h++)X[h]=.55+f()*.8;const J={};function Y(){const h=(T,N)=>{const z=o.createShader(T);return o.shaderSource(z,N),o.compileShader(z),z},u=o.createProgram();o.attachShader(u,h(o.VERTEX_SHADER,`precision highp float;
attribute vec3 aP,aN;attribute vec4 aJ,aW,aX;attribute float aS;
uniform vec4 uB[78];uniform vec2 uRes,uOff;uniform float uF,uD,uSize,uDpr,uT,uPh,uShock,uHov,uAl,uPC,uPS;
varying float vI;
vec3 tp(int j,vec3 p){vec4 a=uB[j*3],b=uB[j*3+1],c=uB[j*3+2];return vec3(dot(a.xyz,p)+a.w,dot(b.xyz,p)+b.w,dot(c.xyz,p)+c.w);}
vec3 tn(int j,vec3 n){return vec3(dot(uB[j*3].xyz,n),dot(uB[j*3+1].xyz,n),dot(uB[j*3+2].xyz,n));}
void main(){
  vec3 p=vec3(0.),n=vec3(0.);
  for(int k=0;k<4;k++){float w=aW[k];if(w>.003){int j=int(aJ[k]+.5);p+=w*tp(j,aP);n+=w*tn(j,aN);}}
  n=normalize(n+vec3(1e-5));
  vec3 L=normalize(vec3(-.3,.45,.85));
  float lit=max(0.,dot(n,L)),fac=clamp(((n.y*uPS+n.z*uPC)+.12)/.42,0.,1.);
  float dn=.008+uShock*.14;
  p.x+=sin(uT*1.1+aX.y+uPh)*dn+cos(aX.z*3.)*uShock*.16;
  p.y+=cos(uT*.9+aX.z+uPh)*dn+sin(aX.y*2.)*uShock*.14;
  p.z+=sin(uT*.7+aX.w+uPh)*dn;
  float y2=p.y*uPC-p.z*uPS,z2=p.y*uPS+p.z*uPC;
  float fl=.84+.16*sin(uT*1.7+aX.w*3.),depth=clamp(1.+z2*.06,.5,1.15);
  vI=(.1+.95*pow(lit,1.25)+uHov*.15+uShock*.25)*aX.x*uAl*fl*depth*(.06+.94*fac);
  float zc=uD-z2;vec2 s=uF*vec2(p.x,y2)/zc+uOff;
  gl_Position=vec4(s.x/(uRes.x*.5),s.y/(uRes.y*.5),0.,1.);
  gl_PointSize=max(1.,uSize*uF/zc*aS*uDpr);
}`)),o.attachShader(u,h(o.FRAGMENT_SHADER,"precision mediump float;varying float vI;uniform float uInk;void main(){vec2 d=gl_PointCoord-.5;float r=dot(d,d)*4.;float a=exp(-r*3.4)*vI;a=mix(a,min(1.,a*.9),uInk);gl_FragColor=vec4(mix(vec3(a),vec3(.06)*a,uInk),a);}")),o.linkProgram(u),o.useProgram(u);const E=T=>o.getAttribLocation(u,T),m=T=>o.getUniformLocation(u,T);{const T=new Float32Array(C*4),N=new Float32Array(C*4),z=new Float32Array(C);for(let j=0;j<C;j++){for(let st=0;st<4;st++)T[j*4+st]=de[j*4+st]===255?25:de[j*4+st];N[j*4]=ze[j],N[j*4+1]=Ae[j*3],N[j*4+2]=Ae[j*3+1],N[j*4+3]=Ae[j*3+2],z[j]=.55+f()*.8}const U=(j,st,la)=>{const da=o.createBuffer();o.bindBuffer(o.ARRAY_BUFFER,da),o.bufferData(o.ARRAY_BUFFER,st,o.STATIC_DRAW);const Go=E(j);o.enableVertexAttribArray(Go),o.vertexAttribPointer(Go,la,o.FLOAT,!1,0,0)};U("aP",Ee,3),U("aN",ye,3),U("aJ",T,4),U("aW",Qe,4),U("aX",N,4),U("aS",z,1)}o.enable(o.BLEND),o.blendFunc(o.ONE,o.ONE),["uInk","uB","uRes","uOff","uF","uD","uSize","uDpr","uT","uPh","uShock","uHov","uAl","uPC","uPS"].forEach(T=>J[T]=m(T))}Y();let ce=null;t.addEventListener("webglcontextlost",h=>{h.preventDefault(),t.style.visibility="hidden"}),t.addEventListener("webglcontextrestored",()=>{Y(),G=!1,t.style.visibility=""}),document.addEventListener("visibilitychange",()=>{try{if(ce=ce||o.getExtension("WEBGL_lose_context"),!ce)return;document.hidden?o.isContextLost()||ce.loseContext():o.isContextLost()&&ce.restoreContext()}catch{}});const ne=new Float32Array(78*4),ue=13;let _=.35,I=.17,x=null,W=100,O=1.5,M=-.15;const ie=(h,u,E)=>{const m=Math.cos(_),T=Math.sin(_),N=u*m-E*T,z=u*T+E*m,U=ue-z;return[te/2+W*ue*h/U,me/2-W*ue*N/U,W*ue/U]},qe=h=>({side:h,x:0,y:0,z:-9,al:0,o:[0,0,0,0,0],roll:0,wr:0,yaw:0,tilt:0}),re=[qe(-1),qe(1)];let ke="off",ee=0,oe=-1,fe=!1,V=0,Te=0,xe=-1,ve=!1,G=!1;const Se=[0,0];function Vt(){W=te<700?te*.25:Math.min(me*.25,te*.2),O=te<700?1.3:c(te/(2*W)*.34,1.3,1.75);const h=Math.round(te*_e),u=Math.round(me*_e);(t.width!==h||t.height!==u)&&(t.width=h,t.height=u),n.style.fontSize=(te<700?12:14)+"px",n.style.letterSpacing=te<700?".38em":".55em";const E=ie(0,M,0);n.style.top=E[1]+"px"}function Pt(h){const u=I+h.yaw,E=-h.side*Math.sin(u),m=Math.cos(u);let T=[-m,0,E];h.side>0&&(T=[m,0,-E]);const N=[E,0,m],z=[0,1,0];let U=[T[0],N[0],z[0],T[1],N[1],z[1],T[2],N[2],z[2],0,0,0];U=a(s(-h.tilt),a(U,a(r(h.roll),s(h.wr))));const j=l(U,0,.5,0);return U[9]=h.x-j[0],U[10]=h.y-j[1],U[11]=h.z-j[2],U}function _t(h){const u=new Array(25);for(let z=0;z<4;z++){const U=5+5*z,j=h.o[z];z>=2&&(u[U]=s(-d(z===2?.05:.12,0,j))),u[U+1]=a(s(-d(1.45,.1,j)),r(d(0,[.06,.02,-.03,-.08][z],j))),u[U+2]=s(-d(1.6,.14,j)),u[U+3]=s(-d(1,.08,j))}const E=h.o[4];u[1]=a(s(d(-.3,0,E)),r(d(-.5,0,E))),u[2]=s(d(-.5,-.05,E)),u[3]=s(d(-.6,-.05,E));const m=new Array(25);m[0]=le;for(let z=1;z<25;z++){let U=a(m[w[z]],L[z]);u[z]&&(U=a(U,u[z])),m[z]=U}const T=a(Pt(h),Z),N=new Array(26);for(let z=0;z<25;z++)N[z]=a(T,a(m[z],ae[z]));return N[25]=Pt(h),N}let mt=1;function Zt(h){if(ke==="off")return;if(h>me*1.3){G||(o.viewport(0,0,t.width,t.height),o.clearColor(0,0,0,0),o.clear(o.COLOR_BUFFER_BIT),G=!0);return}G=!1,o.viewport(0,0,t.width,t.height),o.clearColor(0,0,0,0),o.clear(o.COLOR_BUFFER_BIT);const u=we.dataset.theme==="light";u?o.blendFunc(o.ONE,o.ONE_MINUS_SRC_ALPHA):o.blendFunc(o.ONE,o.ONE),o.uniform1f(J.uInk,u?1:0),dn>40&&mt>.4?mt=.4:dn>28&&mt>.65&&(mt=.65);const E=Math.floor(C*(te<700?.55:1)*mt);o.uniform2f(J.uRes,te,me),o.uniform2f(J.uOff,0,h),o.uniform1f(J.uF,W*ue),o.uniform1f(J.uD,ue),o.uniform1f(J.uSize,.034),o.uniform1f(J.uDpr,t.width/te),o.uniform1f(J.uT,performance.now()/1e3),o.uniform1f(J.uShock,V),o.uniform1f(J.uPC,Math.cos(_)),o.uniform1f(J.uPS,Math.sin(_));for(let m=0;m<2;m++){const T=re[m];if(T.al<.003)continue;const N=_t(T);for(let z=0;z<26;z++){const U=N[z],j=z*12;ne[j]=U[0],ne[j+1]=U[1],ne[j+2]=U[2],ne[j+3]=U[9],ne[j+4]=U[3],ne[j+5]=U[4],ne[j+6]=U[5],ne[j+7]=U[10],ne[j+8]=U[6],ne[j+9]=U[7],ne[j+10]=U[8],ne[j+11]=U[11]}o.uniform4fv(J.uB,ne),o.uniform1f(J.uPh,m?1.7:0),o.uniform1f(J.uHov,Se[m]),o.uniform1f(J.uAl,T.al),o.drawArrays(o.POINTS,0,E)}}const en=()=>{if(b.ctx&&b.on)try{ht(70,1.2,.55,.6,"lowpass"),ht(260,1,.18,.1,"lowpass")}catch{}},Yn=()=>{if(b.ctx&&b.on)try{ht(1400,.7,.45,.04,"bandpass"),ht(120,1,.4,.14,"lowpass")}catch{}},Ct=()=>{if(b.ctx&&b.on)try{ht(110,1,.25,.18,"lowpass")}catch{}},Le=h=>{ke=h,ee=0},We=(h,u,E,m)=>{const T=1-Math.exp(-E*u);for(const N in m)h[N]+=(m[N]-h[N])*T},Oe=h=>h.side*O,Jo=2.95,ra=[.1,.05,0,.14,.18],Bn=(h,u,E,m,T)=>{for(let N=0;N<5;N++)h.o[N]=d(u,E,g((m-ra[N])/T))},Ln=h=>["hl","hr"].forEach(u=>{const E=document.getElementById(u);E&&(E.tabIndex=h?0:-1)});function co(h){if(ke==="idle"){try{Tn()}catch{}oe=h,fe=x===null?Math.random()<.5:x,Ct(),Le("pick"),Ln(!1),we.classList.remove("hov")}}function ha(h,u){if(ke==="off")return;ee+=u,V+=(Te-V)*Math.min(1,u*9),Te*=Math.exp(-u*2.6);const E=h/1e3;switch(n.classList.toggle("show",ke==="idle"&&ee>.4&&ve),ke){case"enter":{re.forEach((m,T)=>{const N=p((ee-T*.18)/3.2);m.x=Oe(m)*d(1.15,1,N),m.y=M+d(.25,0,N),m.z=d(-9,0,N),m.al=c(N*1.3,0,1),m.wr=d(.25,0,N),m.roll=0,m.o=[0,0,0,0,0]}),ee>=3.4&&(ve=!0,Le("idle"));break}case"idle":{re.forEach((m,T)=>{Se[T]+=((xe===T?1:0)-Se[T])*Math.min(1,u*8),We(m,5,u,{x:Oe(m),y:M+Math.sin(E*.75+T*2.1)*.03+Se[T]*.05,z:Se[T]*.3,al:1,wr:Math.sin(E*.6+T)*.03-Se[T]*.06,roll:Math.sin(E*.5+T*1.3)*.035,yaw:0}),m.o=[0,0,0,0,0]});break}case"pick":{ve=!1,re.forEach((m,T)=>{Se[T]*=Math.exp(-u*6),T===oe?We(m,7,u,{x:Oe(m),y:M+.06,z:.3,al:1,wr:-.08,roll:0}):We(m,4,u,{x:Oe(m),y:M,z:-.4,al:.4,wr:0,roll:0})}),ee>=.55&&(Le("open"),Yn());break}case"open":{if(re.forEach((m,T)=>{if(T!==oe){We(m,4,u,{x:Oe(m),y:M,z:-.4,al:.4});return}if(fe)We(m,6,u,{x:Oe(m),y:M+.04,z:.3,wr:d(-.08,.12,g(ee/1.2)),roll:0}),Bn(m,0,1,ee,.85);else{const N=g(ee/1.15);m.roll=Jo*N,m.tilt=.28*N,m.wr=0,Bn(m,0,.8,ee-.2,.8),We(m,6,u,{x:Oe(m),y:M+.1,z:.4})}}),ee>=1.4)if(fe){Le("win");const m=re[oe],T=Pt(m),N=l(T,0,.55,-.22),z=ie(N[0],N[1],N[2]);Xn(z[0],z[1])}else Le("lose_hold");break}case"win":{re.forEach((m,T)=>{T===oe?We(m,6,u,{x:Oe(m),y:M+.04,z:.3,wr:.12}):We(m,1.5,u,{x:Oe(m)*1.2,z:-8,al:0})}),ee>=2.2&&Le("held");break}case"held":{re.forEach((m,T)=>{T!==oe&&(m.al=0)});break}case"lose_hold":{re.forEach((m,T)=>{T===oe&&We(m,3,u,{y:M+.08+Math.sin(E*1.2)*.01})}),ee>=1.7&&Le("lose_close");break}case"lose_close":{re.forEach((m,T)=>{if(T===oe){const N=1-g(ee/1.1);m.roll=Jo*N,m.tilt=.28*N,Bn(m,.8,0,ee,.75),We(m,5,u,{x:Oe(m),y:M,z:0,wr:0})}else We(m,3.5,u,{x:Oe(m),y:M,z:0,al:1,wr:0})}),ee>=1.25&&(re.forEach(m=>{m.roll=0,m.tilt=0,m.o=[0,0,0,0,0]}),Le("bump_in"));break}case"bump_in":{const m=k(ee/.42);re.forEach(T=>{T.x=T.side*d(O,.6,m),T.y=M+.06*Math.sin(m*Math.PI),T.z=0,T.al=1,T.yaw=-.12*m}),ee>=.42&&(Te=1,en(),Le("bump_out"));break}case"bump_out":{const m=p(ee/1.2);re.forEach(T=>{T.x=T.side*d(.6,O,m),T.y=M,T.yaw=-.12*(1-m)}),ee>=1.2&&(oe=-1,ve=!0,Ln(!0),Le("idle"));break}case"rewind":{re.forEach((m,T)=>{T===oe?(Bn(m,1,0,ee,.8),We(m,4,u,{x:Oe(m),y:M,z:0,wr:0,roll:0})):We(m,2.2,u,{x:Oe(m),y:M,z:0,al:1})}),ee>=1.8&&(oe=-1,ve=!0,Ln(!0),Le("idle"));break}}}function Qo(h,u){if(ke!=="idle")return-1;let E=-1,m=1e9;return re.forEach((T,N)=>{const z=ie(T.x,T.y,T.z),U=z[2]*.8,j=Math.hypot(h-z[0],u-z[1]);j<U&&j<m&&(m=j,E=N)}),E}return window.addEventListener("pointermove",h=>{if(ke!=="idle")return;const u=Qo(h.clientX,h.clientY);u!==xe&&(xe=u,we.classList.toggle("hov",u>=0))},{passive:!0}),window.addEventListener("pointerdown",h=>{if(ke!=="idle")return;const u=Qo(h.clientX,h.clientY);u>=0&&(xe=u,co(u))},{passive:!0}),document.getElementById("hl").addEventListener("click",()=>co(0)),document.getElementById("hr").addEventListener("click",()=>co(1)),{start(){if(Vt(),ke==="held"){Le("rewind");return}oe=-1,xe=-1,ve=!1,re.forEach(h=>{h.o=[0,0,0,0,0],h.al=0,h.z=-9,h.roll=0,h.wr=0,h.yaw=0,h.tilt=0}),Le("enter")},update(h,u){ke!=="off"&&Vt(),ha(h,u)},render:Zt,skip(){ke!=="enter"&&ke!=="idle"||(re.forEach(h=>{h.al=1,h.z=0,h.x=Oe(h),h.y=M,h.o=[0,0,0,0,0]}),ve=!1,oe=Math.random()<.5?0:1,fe=!0,Le("pick"),Ln(!1))},dbg:{hs:re,setPit(h){_=h},setIn(h){I=h},force(h){x=h},setSt:Le,get st(){return ke},set st(h){ke=h}}}}const js=(Rt()?new Promise(e=>setTimeout(e,6e3)):Promise.resolve()).then(()=>fetch("hand.json")).then(e=>{if(!e.ok)throw 0;return e.json()}).then(e=>{Ft=Os(Uint8Array.from(atob(e.b),t=>t.charCodeAt(0)).buffer)}).catch(()=>{Ft={start(){Xn(te*.5,-me*.06)},update(){},render(){},skip(){}}});let ki=performance.now(),Pn=0,vi=0;function ia(e){requestAnimationFrame(ia);const t=Math.min(.05,(e-ki)/1e3);ki=e;{const o=Math.min(100,e-oi);oi=e,dn=dn*.95+o*.05,++ni>150&&dn>27&&Nn>.6&&_e>1.05&&!document.hidden&&(Nn=Math.max(.6,Nn-.2),ni=0,Hi())}{const o=we.classList.contains("locked")||we.classList.contains("modal");o&&!gt.isStopped?gt.stop():!o&&gt.isStopped&&gt.start()}gt.raf(e),we.classList.contains("locked")&&window.scrollY>0&&window.scrollTo(0,0),Ft.update(e,t);const n=window.scrollY,i=n-vi;if(vi=n,Ge){const o=Be((e-Ge.t0)/Ge.d,0,1);St=tt(Ge.from,Ge.to,Ge.ease(o)),o>=1&&(St=Ge.to,Ge=null)}if(cn*=Math.pow(.03,t),he==="drop"){const o=Be((e-ja)/Ua,0,1),a=Oa*Math.pow(1-o,4);o>.45&&!Ao&&(Ao=!0,Ge={t0:e,d:3600,from:0,to:1,ease:Mi});for(let s=0;s<H;s++)R[s]=s<nt?Lt[s]:Ce[s],D[s]=(s<nt?It[s]:Me[s])+a,je[s]=R[s],Ze[s]=D[s];if(o>=1){he="knot";for(let s=1;s<H;s++)je[s]-=Math.pow(s/H,1.4)*.5}}else if(he==="knot"||he==="free"||he==="reel"){if(he==="reel"&&At){const a=(e-At.t0)/1e3;for(At.acc+=(80+1100*a)*t;At.acc>=1&&H>2;)At.acc-=1,H--;H<=2&&(he="hands",Wi(),setTimeout(Ci,350))}Pn+=t;let o=0;for(;Pn>=qt&&o<6;)_a(e),Pn-=qt,o++;o>=6&&(Pn=0)}if(he==="knot"&&!fn&&St>.97&&!Ge&&(fn=!0,Lo.classList.add("show"),pn.classList.add("show")),he==="free"&&Ot>0&&(Ot=Math.max(0,Ot-t*.45)),Bt&&(mn=Math.min(1,mn+t*.35)),Fn+=(i-Fn)*.12,Bt&&he==="free"&&Math.abs(Fn)>.3){const o=Be(Fn,-45,45)*.018;for(let a=1;a<H;a++)ot[a]===1||Me[a]<n-200||Me[a]>n+me+200||(R[a]+=Math.sin(D[a]*.0018+e*6e-4)*o*(lt[a]===void 0?1:lt[a]))}if(n>40&&Ut.classList.contains("show")&&Ut.classList.remove("show"),Et.dirty&&he==="free"&&!P&&!dt()&&(Et.dirty=!1,we.classList.toggle("grab",Ro(Et.x,Et.y+n,16)>0)),(!dt()||performance.now()-To<1e3)&&fs(e),P){const o=P.i;io(!0,Math.hypot(P.cx-Ce[o],P.cy-Me[o]),P.sp||0),P.sp=(P.sp||0)*.8}dt()&&performance.now()-To>800||(as(e),Ft.render(n))}Ht(!0);let Ai=0,no="";const jo=()=>[innerWidth,innerHeight,document.documentElement.clientWidth,document.body.scrollHeight].join(",");no=jo();const Uo=()=>{clearTimeout(Ai),Ai=setTimeout(()=>{if(dt())return;const e=jo();e!==no&&(no=e,Ht(!1))},150)};window.addEventListener("resize",Uo);window.addEventListener("resize",()=>{const e=document.querySelector(".wb-title");e&&Ne>=0&&Wo(e)});S("#skip").addEventListener("click",()=>{S("#skip").classList.remove("show"),Ft.skip()});location.hash==="#dbg"&&(window.__y={dome:()=>wt,rope:()=>({X:R,Y:D,GX:Ce,GY:Me,stiff:ot,swW:lt}),relay:()=>Ht(!1),st:()=>[he,H,Pe,!!P],get HANDS(){return Ft},get phase(){return he}});"ResizeObserver"in window&&new ResizeObserver(Uo).observe(document.body);document.fonts&&document.fonts.ready&&document.fonts.ready.then(()=>{Ht(!1),no=jo()});try{history.scrollRestoration="manual"}catch{}document.addEventListener("visibilitychange",()=>{b.ctx&&(document.hidden?b.ctx.suspend().catch(()=>{}):b.on&&b.ctx.resume().catch(()=>{}))});requestAnimationFrame(ia);const Us=!!(so()||Mn()||ao()!==void 0||ho()!==void 0||Sn()||Rt());Promise.all([Us?null:js,Promise.race([document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve(),new Promise(e=>setTimeout(e,1400))])]).then(()=>{Ht(!1),so()||Mn()||ao()!==void 0||ho()!==void 0||Sn()||Rt()?(Xn(te*.5,-me*.06),at()):Ci();const e=document.getElementById("pre");e&&(e.classList.add("off"),setTimeout(()=>e.remove(),1200))});const Ti="M2 2 L23 11.5 L13.6 14 L10.6 23.5 Z",Js=`
html.ycc,html.ycc *{cursor:none!important}
html.ycc input:not([type=range]):not([type=checkbox]):not([type=radio]):not([type=button]):not([type=submit]),html.ycc textarea,html.ycc [contenteditable=true]{cursor:text!important}
.ycur{position:fixed;left:0;top:0;z-index:2147483647;pointer-events:none;opacity:0;transition:opacity .15s;will-change:transform;filter:drop-shadow(0 2px 3px rgba(0,0,0,.6))}
.ycur.on{opacity:1}
.ycur.on.off{opacity:0}
.ycur svg{display:block;margin:-2px 0 0 -2px;transform-origin:2px 2px}
.ycur-trail{position:fixed;left:0;top:0;width:100vw;height:100vh;pointer-events:none;z-index:2147483646}
`,Qs="a,button,[role=button],[data-go],[data-art],[data-ia],[data-music],label,select,summary,.card,.work,.gitem,.pin,.up-hit,.dome-pin.on,.row,.seek,input[type=range],input[type=checkbox],input[type=radio]",Gs="input:not([type=range]):not([type=checkbox]):not([type=radio]):not([type=button]):not([type=submit]),textarea,[contenteditable=true]",Cn=["#e3141f","#b30f18","#7a0a10"];function aa(e,t){const n=e.document;if(!n||n.documentElement.classList.contains("ycc")||!(e.matchMedia&&e.matchMedia("(hover:hover) and (pointer:fine)").matches))return;const o=n.documentElement,a=e.matchMedia("(prefers-reduced-motion: reduce)").matches,s=new e.Path2D(Ti),r=n.createElement("style");r.textContent=Js;const l=n.createElement("div");l.className="ycur",l.setAttribute("aria-hidden","true"),l.innerHTML=`<svg viewBox="0 0 28 28" width="28" height="28"><path d="${Ti}" fill="#fff" stroke="rgba(0,0,0,.6)" stroke-width="1.1" stroke-linejoin="round"/></svg>`;const c=n.createElement("canvas");c.className="ycur-trail",c.setAttribute("aria-hidden","true");const d=c.getContext("2d");let g=0,p=0,k=1;const y=()=>{k=Math.min(2,e.devicePixelRatio||1),g=e.innerWidth,p=e.innerHeight,c.width=Math.round(g*k),c.height=Math.round(p*k)};let f=-100,v=-100,A=!1,F=0,L=0;const ae=Math.atan2(2-12.8,2-12.8);let le=0,Z=1,w=1,Q=null,K=null,q=0;const be=()=>l.firstElementChild,se=()=>{const Y=be();Y&&(Y.style.transform=`rotate(${le.toFixed(4)}rad) scale(${Z.toFixed(3)})`)};function He(Y,ce){if(Q===null){Q=Y,K=ce;return}const ne=Y-Q,ue=ce-K,_=Math.hypot(ne,ue);if(_<3)return;Q=Y,K=ce;let x=Math.atan2(ue,ne)-ae-le;x=Math.atan2(Math.sin(x),Math.cos(x)),le+=x*Math.min(1,.25+_/60),se()}function Ke(){q=0;const Y=()=>{Z+=(w-Z)*.35,se(),Math.abs(w-Z)>.005?q=e.requestAnimationFrame(Y):(Z=w,se())};e.cancelAnimationFrame(q),Y()}const C=[];function Ee(Y){const ce=t&&n.getElementById("gcur"),ue=ce&&ce.classList.contains("show")&&!o.classList.contains("modal")||Y&&Y.closest&&Y.closest(Gs);l.classList.toggle("off",!!ue);const _=o.classList.contains("hov")||o.classList.contains("grab")||o.classList.contains("grabbing")||!!(Y&&Y.closest&&Y.closest(Qs));return l.classList.toggle("hot",_),!ue}const ye=Y=>{A=Y,l.classList.toggle("on",Y),Y||(C.length=0,d.setTransform(1,0,0,1,0,0),d.clearRect(0,0,c.width,c.height))};function de(Y){if(Y.target&&Y.target.tagName==="IFRAME"){A&&ye(!1);return}try{e.parent!==e&&e.parent.__yccHide&&e.parent.__yccHide()}catch{}(e.__yccKids||[]).forEach(ne=>{try{ne.__yccHide&&ne.__yccHide()}catch{}}),f=Y.clientX,v=Y.clientY,He(f,v),l.style.transform=`translate3d(${f}px,${v}px,0)`,A||ye(!0);const ce=Ee(Y.target);!a&&ce&&(C.push({x:f,y:v,t:e.performance.now()}),C.length>80&&C.shift(),Qe())}const Qe=()=>{F||(F=e.requestAnimationFrame(X))};function ze(Y,ce){const ne=Y-ce;for(let ue=C.length-1;ue>0;ue--){const _=C[ue-1],I=C[ue];if(_.t<=ne){const x=I.t===_.t?1:Math.min(1,Math.max(0,(ne-_.t)/(I.t-_.t)));return{x:_.x+(I.x-_.x)*x,y:_.y+(I.y-_.y)*x}}}return C.length?{x:C[0].x,y:C[0].y}:{x:f,y:v}}function Ae(Y,ce,ne,ue,_){if(d.globalAlpha=Math.min(1,ue),d.fillStyle=ne,_>1){const I=3+(Math.random()*5|0),x=ce-2,W=28,O=W/I;for(let M=0;M<I;M++){const ie=Math.random()<.55?(Math.random()-.5)*_:0;d.save(),d.beginPath(),d.rect(Y-60,x+M*O,160,O+.6),d.clip(),d.translate(Y+ie,ce),d.rotate(le),d.translate(-2,-2),d.fill(s),d.restore()}}else d.save(),d.translate(Y,ce),d.rotate(le),d.translate(-2,-2),d.fill(s),d.restore()}function X(Y){for(F=0;C.length&&Y-C[0].t>260;)C.shift();if(d.setTransform(1,0,0,1,0,0),d.clearRect(0,0,c.width,c.height),l.classList.contains("off")||!A){C.length=0,L=0;return}const ce=ze(Y,16),ne=ze(Y,120),ue=Math.hypot(ce.x-ne.x,ce.y-ne.y),_=Math.min(1,ue/140)+L;if(_>.02){d.setTransform(k,0,0,k,0,0);const I=_>.35?6+_*18:0,x=ze(Y,28),W=ze(Y,50),O=ze(Y,76),M=L?3*L:0,ie=Math.min(1,_);if(Ae(O.x+M,O.y,Cn[2],.45*ie,I),Ae(W.x,W.y+M*.3,Cn[1],.6*ie,I),Ae(x.x-M,x.y,Cn[0],.8*ie,I),_>.5&&Math.random()<.5){d.globalAlpha=.4*_,d.fillStyle=Cn[0];const qe=O.y+Math.random()*22,re=10+Math.random()*40*_;d.fillRect(Math.min(O.x,f)-re*.3,qe,re,1)}d.globalAlpha=1}L*=.82,L<.02&&(L=0),(C.length>1||L)&&Qe()}e.addEventListener("pointermove",Y=>{Y.pointerType!=="touch"&&de(Y)},{passive:!0}),e.addEventListener("pointerdown",Y=>{Y.pointerType!=="touch"&&(l.classList.add("down"),w=.82,Ke(),a||(L=.9,C.push({x:f,y:v,t:e.performance.now()}),Qe()))},{passive:!0}),e.addEventListener("pointerup",()=>{l.classList.remove("down"),w=1,Ke()},{passive:!0}),n.addEventListener("mouseout",Y=>{(!Y.relatedTarget||Y.relatedTarget.tagName==="IFRAME")&&ye(!1)}),n.addEventListener("mouseover",Y=>{Y.target&&Y.target.tagName==="IFRAME"&&ye(!1)}),e.__yccHide=()=>{A&&ye(!1)},e.addEventListener("blur",()=>ye(!1)),e.addEventListener("resize",y),e.addEventListener("scroll",()=>{A&&Ee(n.elementFromPoint(f,v))},{passive:!0});const J=()=>{y(),(n.head||n.documentElement).appendChild(r),n.body.appendChild(c),n.body.appendChild(l),o.classList.add("ycc")};n.body?J():n.addEventListener("DOMContentLoaded",J)}function sa(e){const t=i=>{if(i.__ycc)return;i.__ycc=1;const o=()=>{try{const a=i.contentWindow;a&&a.document&&a.location.origin===e.location.origin&&(aa(a,!1),sa(a),(e.__yccKids=(e.__yccKids||[]).filter(s=>!s.closed&&s!==a)).push(a))}catch{}};i.addEventListener("load",o),o()},n=i=>{i.tagName==="IFRAME"?t(i):i.querySelectorAll&&i.querySelectorAll("iframe").forEach(t)};try{n(e.document.documentElement),new e.MutationObserver(i=>i.forEach(o=>o.addedNodes.forEach(n))).observe(e.document.documentElement,{childList:!0,subtree:!0})}catch{}}aa(window,!0);sa(window);
