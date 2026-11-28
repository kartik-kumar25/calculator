const outputScreen = document.querySelector('.js-output-section');

let outputText = '';
let lastButtonWasSpecial = false;

document.querySelectorAll('.js-button').forEach((button) => {

  button.addEventListener('click', () => {
    const isSpecial = button.classList.contains('js-special-button');

    if(isSpecial && lastButtonWasSpecial){
      outputText = outputText.slice(0, -1);
    }

    outputText += button.dataset.value;
    outputScreen.innerHTML = outputText;

    lastButtonWasSpecial = isSpecial;
  });
});


document.querySelectorAll('.js-commands').forEach((command) => {
  command.addEventListener('click', () => {
    const isCommand = command.classList.contains('js-delete-button');
    const doReset = command.classList.contains('js-reset-button');

    if(isCommand){
      outputText = outputText.slice(0, -1);
    }else if(doReset){
      outputText = 0;
    }
    
    else if(command.classList.contains('js-equal-button')){
      outputText = eval(outputText.replace(/x/g, '*'));
    }
    
    outputScreen.innerHTML = outputText;
  })
})

//////TOGGLE BOX///////
const toggleBar = document.querySelector('.toggle-bar');
const mainTheme = document.querySelector('body');

toggleBar.addEventListener('click', () => {
  if (toggleBar.classList.contains('theme-1')) {
    toggleBar.classList.remove('theme-1');
    toggleBar.classList.add('theme-2');

    mainTheme.classList.remove('main-theme-1');
    mainTheme.classList.add('main-theme-2');
  } else if (toggleBar.classList.contains('theme-2')) {
    toggleBar.classList.remove('theme-2');
    toggleBar.classList.add('theme-3');

    mainTheme.classList.remove('main-theme-2');
    mainTheme.classList.add('main-theme-3');
  } else if (toggleBar.classList.contains('theme-3')) {
    toggleBar.classList.remove('theme-3');
    toggleBar.classList.add('theme-1');

    mainTheme.classList.remove('main-theme-3');
    mainTheme.classList.add('main-theme-1');
  }
});
