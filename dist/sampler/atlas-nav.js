// Only use a patch route that the public Sampler actually exposes.
const returnLink = document.querySelector('.atlas-return');
function updateReturnLink() {
  const patch = location.hash.slice(1);
  const visible = [...document.querySelectorAll('.on-cloth')].some(link => link.hash === location.hash);
  const atlasId = patch.replace(/^stitches-/, '');
  returnLink.href = visible ? '../#map/' + atlasId : '../#patch-map';
}
window.addEventListener('hashchange', updateReturnLink);
updateReturnLink();
