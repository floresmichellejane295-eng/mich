
/* GMMTHE browser-only demo account system. Never use real passwords/data here. */
(() => {
 const U='gmmthe_demo_users_v1', S='gmmthe_demo_current_user_v1', A='gmmthe_demo_access_choice_v1';
 const read=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}};
 const users=()=>read(U,[]), current=()=>read(S,null), logged=()=>!!current();
 const toast=m=>typeof showToast==='function'?showToast(m):alert(m);
 const html=`<div class="gmmthe-auth-backdrop" id="gAuth" aria-hidden="true"><section class="gmmthe-auth-panel" role="dialog" aria-modal="true">
 <button class="gmmthe-auth-close" id="gAuthClose" type="button" aria-label="Close" hidden>×</button><div class="gmmthe-auth-mark">G</div>
 <span class="eyebrow">YOUR LITTLE FAN MERCH CORNER</span><h2 id="gAuthTitle">Welcome to GMMTHÉ!</h2><p class="gmmthe-auth-subtitle" id="gAuthSub">Log in or create an account to enjoy the full shopping experience.</p>
 <div class="gmmthe-auth-tabs"><button class="active" type="button" data-tab="login">Log In</button><button type="button" data-tab="register">Create Account</button></div>
 <form id="gLogin" class="gmmthe-auth-form"><label>Email address<input id="gLoginEmail" type="email" required autocomplete="username"></label><label>Password<input id="gLoginPass" type="password" required autocomplete="current-password"></label><p id="gLoginMsg" class="gmmthe-auth-message"></p><button class="primary-button" type="submit">Log In ♡</button></form>
 <form id="gRegister" class="gmmthe-auth-form" hidden><label>Full name<input id="gRegName" required maxlength="70"></label><label>Email address<input id="gRegEmail" type="email" required maxlength="100"></label><label>Username<input id="gRegUser" required minlength="3" maxlength="24"></label><label>Password<input id="gRegPass" type="password" required minlength="6"></label><label>Confirm password<input id="gRegConfirm" type="password" required minlength="6"></label><p id="gRegMsg" class="gmmthe-auth-message"></p><button class="primary-button" type="submit">Create My Account ♡</button></form>
 <button class="gmmthe-guest-button" id="gGuest" type="button">Continue as Guest</button><p class="gmmthe-auth-footnote">Guests can browse products. An account is required for wishlist, cart, checkout, order history and rewards.</p>
 <p class="gmmthe-auth-demo-note">School demo only: account information is saved in this browser. Do not use a real password.</p></section></div>
 <div class="gmmthe-user-chip" id="gUserChip"><span id="gUserGreeting">Browsing as Guest</span><button id="gLoginOpen" type="button">Log In / Register</button><button id="gLogout" type="button" hidden>Log out</button></div>`;
 document.body.insertAdjacentHTML('beforeend',html);
 const back=document.getElementById('gAuth'), login=document.getElementById('gLogin'), reg=document.getElementById('gRegister');
 let welcome=false;
 function tab(which){let l=which==='login';login.hidden=!l;reg.hidden=l;document.querySelectorAll('[data-tab]').forEach(b=>b.classList.toggle('active',b.dataset.tab===which));document.getElementById('gAuthTitle').textContent=l?'Welcome Back!':'Join the GMMTHÉ family!';document.getElementById('gAuthSub').textContent=l?'Log in to continue your shopping journey.':'Create an account and collect rewards with every purchase.';}
 function open(reason='action',which='login'){welcome=reason==='welcome';document.getElementById('gAuthClose').hidden=welcome;document.getElementById('gGuest').hidden=!welcome;tab(which);back.classList.add('open');back.setAttribute('aria-hidden','false');}
 function close(){back.classList.remove('open');back.setAttribute('aria-hidden','true');}
 function refresh(){let u=current(),chip=document.getElementById('gUserChip');chip.hidden=false;document.getElementById('gUserGreeting').textContent=u?'Hi, '+u.name.split(' ')[0]+'!':'Browsing as Guest';document.getElementById('gLoginOpen').hidden=!!u;document.getElementById('gLogout').hidden=!u;}
 function requireUser(){if(logged())return true;open('action','login');return false;}
 window.gmmtheRequireAccount=requireUser;window.gmmtheIsLoggedIn=logged;window.gmmtheCurrentCustomer=current;window.gmmtheOpenLogin=()=>open('action','login');
 document.querySelectorAll('[data-tab]').forEach(b=>b.addEventListener('click',()=>tab(b.dataset.tab)));
 document.getElementById('gAuthClose').onclick=close;
 back.addEventListener('click',e=>{if(e.target===back&&!welcome)close()});
 document.getElementById('gGuest').onclick=()=>{sessionStorage.setItem(A,'guest');close();toast("You're browsing as a guest. Create an account to shop! ♡")};
 login.addEventListener('submit',e=>{e.preventDefault();let email=document.getElementById('gLoginEmail').value.trim().toLowerCase(),pass=document.getElementById('gLoginPass').value,u=users().find(x=>x.email===email&&x.password===pass),msg=document.getElementById('gLoginMsg');if(!u){msg.textContent='Email or password is incorrect.';msg.className='gmmthe-auth-message error';return;}localStorage.setItem(S,JSON.stringify({email:u.email,name:u.name,username:u.username}));localStorage.setItem('gmmthe_customer_profile_v1',JSON.stringify({name:u.name,email:u.email,phone:u.phone||'',address:u.address||''}));sessionStorage.setItem(A,'member');close();refresh();toast('Welcome to GMMTHÉ, '+u.name.split(' ')[0]+'! ♡');login.reset();});
 reg.addEventListener('submit',e=>{e.preventDefault();let name=document.getElementById('gRegName').value.trim(),email=document.getElementById('gRegEmail').value.trim().toLowerCase(),username=document.getElementById('gRegUser').value.trim(),password=document.getElementById('gRegPass').value,confirm=document.getElementById('gRegConfirm').value,msg=document.getElementById('gRegMsg'),all=users();if(password!==confirm){msg.textContent='Your passwords do not match.';msg.className='gmmthe-auth-message error';return;}if(all.some(x=>x.email===email||x.username.toLowerCase()===username.toLowerCase())){msg.textContent='That email or username is already registered.';msg.className='gmmthe-auth-message error';return;}let u={name,email,username,password,phone:'',address:'',createdAt:new Date().toISOString()};all.push(u);localStorage.setItem(U,JSON.stringify(all));localStorage.setItem(S,JSON.stringify({email,name,username}));localStorage.setItem('gmmthe_customer_profile_v1',JSON.stringify({name,email,phone:'',address:''}));sessionStorage.setItem(A,'member');reg.reset();close();refresh();toast('Your GMMTHÉ account has been created! ♡');});
 document.getElementById('gLoginOpen').onclick=()=>open('action','login');
 document.getElementById('gLogout').onclick=()=>{localStorage.removeItem(S);sessionStorage.setItem(A,'guest');refresh();toast('You have logged out. You can continue browsing as a guest.')};
 document.getElementById('accountForm')?.addEventListener('submit',()=>{let u=current();if(!u)return;let all=users(),i=all.findIndex(x=>x.email===u.email);if(i<0)return;all[i].name=document.getElementById('accountName').value.trim();all[i].phone=document.getElementById('accountPhone').value.trim();all[i].address=document.getElementById('accountAddress').value.trim();localStorage.setItem(U,JSON.stringify(all));localStorage.setItem(S,JSON.stringify({email:all[i].email,name:all[i].name,username:all[i].username}));refresh();});
 // Block cart, add-to-cart and checkout for guests.
 const wrap=(name)=>{let fn=window[name];if(typeof fn==='function')window[name]=function(...args){if(!requireUser())return;return fn.apply(this,args)}};
 ['addToCart','openCart','openCheckout','gmmtheOpenAccount','gmmtheOpenOrderHistory','openTracking'].forEach(wrap);
 // Stop pre-registered cart/checkout click handlers before they can open for guests.
 document.addEventListener('click',e=>{let b=e.target.closest('#cartShortcut,#floatingCartButton,#checkoutButton');if(b&&!logged()){e.preventDefault();e.stopImmediatePropagation();requireUser()}},true);
 // Existing wishlist click handler is stopped in capture phase for guests.
 document.addEventListener('click',e=>{let b=e.target.closest('[data-wishlist]');if(b&&!logged()){e.preventDefault();e.stopImmediatePropagation();requireUser()}},true);
 document.getElementById('productReviewForm')?.addEventListener('submit',e=>{if(!logged()){e.preventDefault();e.stopImmediatePropagation();requireUser()}},true);
 refresh();
 if(!logged()&&sessionStorage.getItem(A)!=='guest')open('welcome','login');
})();
