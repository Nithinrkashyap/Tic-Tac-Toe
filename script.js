let buttons = document.querySelectorAll("div.box-items");

console.log("button array", buttons);

//^ initially before game starts X starts

let currentuser = "X";

// let number_of_clicks = 0;
function changeuserturnbasedOn_X_O(target_element, currentuser) {
  target_element.textContent = currentuser;
  target_element.setAttribute("id", currentuser);
}
function stop_game() {
  let stop_buttons = document.querySelector("div.box");
  stop_buttons.style.pointerEvents = "none";

  for (let i = 0; i < buttons.length; i++) {
    buttons[i].style.pointerEvents = "none";
  }
}
function style_for_those_USERBTN_X(user_clicked_array_X, winning_patterns) {
  let winning_counter = 0;

  let user_clicked_array_X_style = [];
  for (let j = 0; j < winning_patterns.length; j++) {
    for (let i = 0; i < user_clicked_array_X.length; i++) {
      for (let k = 0; k < winning_patterns[j].length; k++) {
        if (user_clicked_array_X[i] === winning_patterns[j][k]) {
          winning_counter++;
          user_clicked_array_X_style.push(user_clicked_array_X[i]);
        }
        if (winning_counter === 3) {
          console.log(
            "user clicked for in style_for_those_USERBTN_X:",
            user_clicked_array_X_style
          );
          return user_clicked_array_X_style;
        }
      }
    }
    winning_counter = 0;
    user_clicked_array_X_style = [];
  }
}

function style_for_those_USERBTN_O(user_clicked_array_O, winning_patterns) {
  let winning_counter = 0;

  let user_clicked_array_O_style = [];
  for (let j = 0; j < winning_patterns.length; j++) {
    for (let i = 0; i < user_clicked_array_O.length; i++) {
      for (let k = 0; k < winning_patterns[j].length; k++) {
        if (user_clicked_array_O[i] === winning_patterns[j][k]) {
          winning_counter++;
          user_clicked_array_O_style.push(user_clicked_array_O[i]);
        }
        if (winning_counter === 3) {
          console.log(
            "user clicked for in style_for_those_USERBTN_O:",
            user_clicked_array_O_style
          );
          return user_clicked_array_O_style;
        }
      }
    }
    winning_counter = 0;
    user_clicked_array_O_style = [];
  }
}

function check_winner_X(user_clicked_array_X, winning_patterns) {
  let winning_counter = 0;

  for (let j = 0; j < winning_patterns.length; j++) {
    for (let i = 0; i < user_clicked_array_X.length; i++) {
      for (let k = 0; k < winning_patterns[j].length; k++) {
        if (user_clicked_array_X[i] === winning_patterns[j][k]) {
          winning_counter++;
        }
        console.log("winning counters:", winning_counter);
        if (winning_counter === 3) {
          console.log("X wins");
          document.querySelector("h2").outerHTML = "<h2>X wins 🚩</h2>";
          let user_clicked_array_X_style = style_for_those_USERBTN_X(
            user_clicked_array_X,
            winning_patterns
          );

          setTimeout(() => {
            for (let i = 0; i < user_clicked_array_X_style.length; i++) {
              buttons[user_clicked_array_X_style[i]].classList.add("winner_X");
            }
          }, 900);

          var audio = new Audio("audio_files/x.wav");
          audio.play();
          setTimeout(() => {
            for (let i = 0; i < user_clicked_array_X_style.length; i++) {
              buttons[user_clicked_array_X_style[i]].classList.remove(
                "winner_X"
              );
            }
          }, 1200);

          console.log("user clicked for X ", user_clicked_array_X);
          stop_game();
          return;
        }
      }
    }
    winning_counter = 0;
  }
}

function check_winner_O(user_clicked_array_O, winning_patterns) {
  let winning_counter = 0;
  for (let j = 0; j < winning_patterns.length; j++) {
    for (let i = 0; i < user_clicked_array_O.length; i++) {
      for (let k = 0; k < winning_patterns[j].length; k++) {
        if (user_clicked_array_O[i] === winning_patterns[j][k]) {
          winning_counter++;
        }
        console.log("winning counters:", winning_counter);
        if (winning_counter === 3) {
          console.log("O wins");
          document.querySelector("h2").outerHTML = "<h2>O wins 🚩</h2>";
          let user_clicked_array_O_style = style_for_those_USERBTN_O(
            user_clicked_array_O,
            winning_patterns
          );
          setTimeout(() => {
            for (let i = 0; i < user_clicked_array_O_style.length; i++) {
              buttons[user_clicked_array_O_style[i]].classList.add("winner_O");
            }
          }, 900);
          var audio = new Audio("audio_files/o.wav");
          audio.play();
          setTimeout(() => {
            for (let i = 0; i < user_clicked_array_O_style.length; i++) {
              buttons[user_clicked_array_O_style[i]].classList.remove(
                "winner_O"
              );
            }
          }, 1200);

          stop_game();
          return;
        }
      }
    }
    winning_counter = 0;
  }
}

//~winning patterns:[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]
let winning_patterns = [
  //! horizontal
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  //!vertical
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  //! diagonal
  [0, 4, 8],
  [2, 4, 6],
];

let user_clicked_array_X = [];
let user_clicked_array_O = [];

for (let i = 0; i < buttons.length; i++) {
  buttons[i].addEventListener("click", function (event) {
    console.log("index:", i);
    console.log("event", event);
    console.log("event.target", event.target);
    let target_element = event.target;

    console.log("target element:", target_element);
    // number_of_clicks++;

    if (currentuser === "X") {
      // event.target.textContent = 'X'
      // event.target.setAttribute('id', 'X');
      // currentuser = 'O';
      changeuserturnbasedOn_X_O(target_element, currentuser);
      currentuser = "O";
      user_clicked_array_X.push(i);
    } else {
      // event.target.textContent = 'O';
      // event.target.setAttribute('id', 'O');
      // currentuser = 'X';
      changeuserturnbasedOn_X_O(target_element, currentuser);
      currentuser = "X";

      user_clicked_array_O.push(i);
    }

    target_element.style.pointerEvents = "none";

    // if (number_of_clicks === 1) {
    //     target_element.style.pointerEvents = 'none';
    //     number_of_clicks = 0;
    // }

    console.log("user clicked array for X:", user_clicked_array_X);

    console.log("user clicked array for O:", user_clicked_array_O);

    //for instance user_clicked_array_X=[0,7,4,1]

    check_winner_X(user_clicked_array_X, winning_patterns);

    check_winner_O(user_clicked_array_O, winning_patterns);
  });
}

function resetGame() {
  console.log("Inside RESET Game function ");
  document.querySelector("h2").textContent = "";
  const parentElement = document.querySelector("div.box");
  console.log("parent element:", parentElement);
  parentElement.style.pointerEvents = "auto";
  for (let i = 0; i < buttons.length; i++) {
    buttons[i].textContent = "";
    buttons[i].style.pointerEvents = "auto";
  }
  user_clicked_array_X = [];
  user_clicked_array_O = [];
  currentuser = "X";
}

const resetButton = document.querySelector("button.reset-btn");
console.log("reset button:", resetButton);
resetButton.addEventListener("click", function (event) {
  console.log(event);
  resetGame();
});
