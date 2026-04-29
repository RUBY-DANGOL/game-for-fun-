import os
import sys

os.system("")

try:
    Cyan = "\033[96m"
    Magenta = "\033[95m"
    Green = "\033[92m"
    Yellow = "\033[93m"
    Red = "\033[91m"
    Bold = "\033[1m"
    Reset = "\033[0m"
except Exception:
    Cyan = Magenta = Green = Yellow = Red = Bold = Reset = ""


def display_board(board):
    cells = []
    for i, val in enumerate(board):
        if val == "X":
            cells.append(f"{Cyan}{Bold}X{Reset}")
        elif val == "O":
            cells.append(f"{Magenta}{Bold}O{Reset}")
        else:
            cells.append(f"{Yellow}{Bold}{i+1}{Reset}")
    print(f"""
{Cyan}{Bold}   |   |   {Reset}
 {cells[0]} | {cells[1]} | {cells[2]}
___|___|___
   |   |   
 {cells[3]} | {cells[4]} | {cells[5]}
___|___|___
   |   |   
 {cells[6]} | {cells[7]} | {cells[8]}
   |   |   
""")


def display_score(x_wins, o_wins, draws):
    print(f"{Cyan}{Bold}+=============================+{Reset}")
    print(f"{Cyan}{Bold}|         SCORE BOARD         |{Reset}")
    print(f"{Cyan}{Bold}+=============================+{Reset}")
    print(f"{Cyan}|{Reset}  {Cyan}{Bold}X{Reset} Wins: {x_wins:<5}  {Magenta}{Bold}O{Reset} Wins: {o_wins:<5}  {Cyan}|{Reset}")
    print(f"{Cyan}|{Reset}          {Yellow}Draws: {draws}{Reset}            {Cyan}|{Reset}")
    print(f"{Cyan}{Bold}+=============================+{Reset}\n")


def get_winner(board):
    lines = [
        (0, 1, 2), (3, 4, 5), (6, 7, 8),
        (0, 3, 6), (1, 4, 7), (2, 5, 8),
        (0, 4, 8), (2, 4, 6)
    ]
    for a, b, c in lines:
        if board[a] == board[b] == board[c] and board[a] in ("X", "O"):
            return board[a], (a, b, c)
    return None, None


def board_full(board):
    return all(cell in ("X", "O") for cell in board)


def get_move(board, player):
    symbol = f"{Cyan}X{Reset}" if player == "X" else f"{Magenta}O{Reset}"
    while True:
        try:
            move = input(f"Player {symbol} turn (1-9): ").strip()
            pos = int(move) - 1
            if pos < 0 or pos > 8:
                print(f"{Red}Invalid input. Choose 1-9.{Reset}")
                continue
            if board[pos] in ("X", "O"):
                print(f"{Red}Cell already taken. Try again.{Reset}")
                continue
            return pos
        except ValueError:
            print(f"{Red}Invalid input. Enter a number 1-9.{Reset}")


def play_again():
    while True:
        response = input(f"{Yellow}Play again? (y/n): {Reset}").strip().lower()
        if response in ("y", "yes"):
            return True
        if response in ("n", "no"):
            return False
        print(f"{Red}Please enter 'y' or 'n'.{Reset}")


def main():
    os.system("cls" if os.name == "nt" else "clear")
    title = f"\n{Cyan}{Bold}    +===================+\n    |    TIC-TAC-TOE    |\n    +===================+{Reset}\n"
    print(title)

    x_wins, o_wins, draws = 0, 0, 0

    while True:
        board = [" "] * 9
        current_player = "X"
        game_over = False

        while not game_over:
            os.system("cls" if os.name == "nt" else "clear")
            display_score(x_wins, o_wins, draws)
            display_board(board)

            winner, line = get_winner(board)
            if winner:
                os.system("cls" if os.name == "nt" else "clear")
                display_score(x_wins, o_wins, draws)
                display_board(board)
                color = Cyan if winner == "X" else Magenta
                print(f"\n{color}{Bold}*** Player {winner} Wins! ***{Reset}\n")
                if winner == "X":
                    x_wins += 1
                else:
                    o_wins += 1
                game_over = True
                break

            if board_full(board):
                os.system("cls" if os.name == "nt" else "clear")
                display_score(x_wins, o_wins, draws)
                display_board(board)
                print(f"\n{Yellow}{Bold}*** It's a Draw! ***{Reset}\n")
                draws += 1
                game_over = True
                break

            pos = get_move(board, current_player)
            board[pos] = current_player
            current_player = "O" if current_player == "X" else "X"

        if not play_again():
            os.system("cls" if os.name == "nt" else "clear")
            display_score(x_wins, o_wins, draws)
            print(f"\n{Cyan}{Bold}Thanks for playing! Final scores above.{Reset}\n")
            break


if __name__ == "__main__":
    main()