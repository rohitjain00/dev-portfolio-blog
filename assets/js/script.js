document.addEventListener('DOMContentLoaded', onLoad);

function onLoad() {
  var themeSelector = document.getElementById('themeSelector');
  if (!themeSelector) {
    return;
  }
  for (var themeName in themeMap) {
    var opt = document.createElement('option');
    opt.value = themeName;
    opt.innerHTML = capitalizeFirstLetter(themeName);
      themeSelector.appendChild(opt);
  }
  themeSelector.addEventListener('change', toggleTheme);
  try {
    const theme = localStorage.getItem('theme');
    if (theme != null && themeMap[theme]) {
      themeSelector.value = theme;
      toggleTheme();
    }
  } catch (e) {
    // ignore storage access errors
  }
}

function toggleTheme() {
  var themeSelector = document.getElementById('themeSelector');
  if (!themeSelector || !themeMap[themeSelector.value]) {
    return;
  }
  var themeName = themeSelector.value;
  try {
    localStorage.setItem('theme', themeName);
  } catch (e) {
    // ignore storage access errors
  }
  var element = document.documentElement;
  changeTheme(element, themeName);
}

function changeTheme(element, themeName) {
  element.setAttribute('data-theme', themeName);
}

function capitalizeFirstLetter(string) {
  return string.charAt(0).toUpperCase() + string.slice(1);
}
