let screen = document.querySelector('.screen');
let turn = 'x'; 
let squares = [];
let gameOver = false;

const end = (num1, num2, num3) => {
  gameOver = true;
  screen.innerHTML = `${squares[num1]} winner`;
  document.getElementById('item' + num1).style.background = '#000';
  document.getElementById('item' + num2).style.background = '#000';
  document.getElementById('item' + num3).style.background = '#000';
  setInterval(() => { screen.innerHTML += '.' }, 1000);
  setTimeout(() => { location.reload() }, 4000);
}

const draw = () => {
  gameOver = true;
  screen.innerHTML = "Draw";
  setInterval(() => { screen.innerHTML += '.' }, 1000);
  setTimeout(() => { location.reload() }, 4000);
}

const winner = () => {
  for (let i = 1; i < 10; i++) {
    squares[i] = document.getElementById('item' + i).innerHTML;
  }

  if (squares[1] == squares[2] && squares[2] == squares[3] && squares[1] != '') {
    end(1, 2, 3);
  }
  if (squares[4] == squares[5] && squares[5] == squares[6] && squares[4] != '') {
    end(4, 5, 6);
  }
  if (squares[7] == squares[8] && squares[8] == squares[9] && squares[7] != '') {
    end(7, 8, 9);
  }
  if (squares[1] == squares[4] && squares[4] == squares[7] && squares[1] != '') {
    end(1, 4, 7);
  }
  if (squares[2] == squares[5] && squares[5] == squares[8] && squares[2] != '') {
    end(2, 5, 8);
  }
  if (squares[3] == squares[6] && squares[6] == squares[9] && squares[3] != '') {
    end(3, 6, 9);
  }
  if (squares[1] == squares[5] && squares[5] == squares[9] && squares[9] != '') {
    end(1, 5, 9);
  }
  if (squares[3] == squares[5] && squares[5] == squares[7] && squares[7] != '') {
    end(3, 5, 7);
  }


  if (!gameOver && squares.slice(1).every(cell => cell !== '')) {
    draw();
  }
}

const aiMove = () => {
  if (gameOver) return;

  let emptySquares = [];
  for (let i = 1; i <= 9; i++) {
    if (document.getElementById('item' + i).innerHTML == '') {
      emptySquares.push(i);
    }
  }

  if (emptySquares.length > 0) {

    let randomIndex = Math.floor(Math.random() * emptySquares.length);
    let move = emptySquares[randomIndex];
    let element = document.getElementById('item' + move);
    element.innerHTML = 'O';
    element.style.color = 'red';
    turn = 'x';
    screen.innerHTML = 'X';
    winner();
  }
}

const game = (id) => {
  if (gameOver) return;

  let element = document.getElementById(id);
  if (turn === 'x' && element.innerHTML == '') {
    element.innerHTML = 'X';
    element.style.color = 'lime';
    turn = 'o';
    screen.innerHTML = 'O';
    winner();

    if (!gameOver) {
      setTimeout(aiMove, 500);
    }
  }
}
