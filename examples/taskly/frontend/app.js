document.getElementById("login").onsubmit = async e => {
  e.preventDefault();
  const r = await fetch("/login?u=a&p=b", {method: "POST"});
  localStorage.token = (await r.json()).token;
};
