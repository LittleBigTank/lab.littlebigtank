const flipCharacterCount = 11;
let flipInterval = null;

const getCurrentFlipPos = (character) => {
  const flipPos = Array.from(character.classList).find(x => x.indexOf('flip-pos-') > -1);
  if (!flipPos) return 0;

  return Number(flipPos.substring('flip-pos-'.length));
}

const flipPanel = (characterNum) => {
  const character = document.getElementsByClassName('flip-character')[characterNum];
  const currentPos = getCurrentFlipPos(character);
  if (Number(character.getAttribute('flipTo')) === currentPos)
    return true;

  let newPos = currentPos + 1;
  if (newPos === 37) {
    setTimeout(() => {
      character.className = 'flip-character';
    }, 225)
  }

  character.className = 'flip-character flipping flip-pos-' + newPos;
  return false;
}

const getFlipNum = (character) => {
  if (character === '' || character === ' ')
    return 0;

  const charCode = character.charCodeAt(0);
  if (charCode < 65)
    return charCode - 47;

  return charCode - 54;
}

const setCharacter = (flipPanelNum, character) => {
  const flipNum = getFlipNum(character.toUpperCase());
  document.getElementsByClassName('flip-character')[flipPanelNum].setAttribute('flipTo', flipNum);
}

const setCharacters = (word) => {
  clearInterval(flipInterval);

  for (let i = 0; i < flipCharacterCount; i++) {
    setCharacter(i, word.charAt(i));
  }

  flipInterval = setInterval(() => {
    let doneCount = 0;
    for (let i = 0; i < flipCharacterCount; i++) {
      if (flipPanel(i)) doneCount++;
    }

    if (doneCount === flipCharacterCount) clearInterval(flipInterval);
  }, 250);
}

const addCharacterFlippers = () => {
  const values = ['','0','1','2','3','4','5','6','7','8','9','A','B','C','D','E','F','G','H','I','J','K','L','M','N','O','P','Q','R','S','T','U','V','W','X','Y','Z',''];
  const node = document.createElement("div");
  node.className = 'flip-character';

  for (let i = 0; i <= 36; i++) {
    const span = document.createElement('span');
    span.setAttribute('data-top', values[i]);
    span.setAttribute('data-bottom', values[i+1]);

    node.appendChild(span);
  }

  for (let i = 0; i < flipCharacterCount; i++) {
    document.getElementsByClassName('flip-board')[0].appendChild(node.cloneNode(true));
  };
}