import { WORDS, Challenge } from "./utils/words";
import { useEffect, useState } from "react";

import { Header } from "./components/Header";
import { Tip } from "./components/Tip";
import { Letter } from "./components/Letter";
import { LettersUsed, LettersUsedProps } from "./components/LettersUsed";
import { Input } from "./components/Input";
import { Button } from "./components/Button";

import styles from "./app.module.css";

function App() {
  // estados
  const [score, setScore] = useState(0);
  const [letter, setLetter] = useState("");
  const [lettersUsed, seLettersUsed] = useState<LettersUsedProps[]>([]);
  const [challenge, setChallenge] = useState<Challenge | null>(null);

  const ATTEMPTS_MARGIN = 5;

  // funcao para reiniciar o game
  function handleRestarGame() {
    const isConfirmed = window.confirm("Deseja mesmo reiniciar?");

    if (isConfirmed) {
      startGame();
    }
  }

  // funcao para iniciar o game
  function startGame() {
    // selecionando palavra
    const index = Math.floor(Math.random() * WORDS.length);
    const randomWord = WORDS[index];

    setChallenge(randomWord);
    setScore(0);
    setLetter("");
    seLettersUsed([]);
  }

  // confirmar palpite (letra)
  function handleConfirm() {
    if (!challenge) {
      return;
    }

    if (!letter.trim()) {
      return alert("Digite uma letra.");
    }

    // transformando a letra usada em maiuscula
    const value = letter.toUpperCase();

    // verificando se a letra existe
    const exists = lettersUsed.find(
      (used) => used.value.toUpperCase() === value
    );

    if (exists) {
      setLetter("");
      return alert("Você já usou esta letra " + value);
    }

    const hits = challenge.word
      .toUpperCase()
      .split("")
      .filter((char) => char === value).length;

    const correct = hits > 0;
    const currentScore = score + hits;

    // adicionando o novo estado das letras utilizadas
    seLettersUsed((prevState) => [...prevState, { value, correct }]);

    setScore(currentScore);

    // resetando letter (input)
    setLetter("");
  }

  // encerrar o jogo
  function endGame(message: string) {
    alert(message);
    startGame();
  }

  // useEffect para ser executado sempre que a aplicação iniciar
  useEffect(() => {
    startGame();
  }, []);

  useEffect(() => {
    if (!challenge) {
      return;
    }

    setTimeout(() => {
      if (score === challenge.word.length) {
        return endGame(`Parabéns, você descobriu a palavra: ${challenge.word}`);
      }

      const attemptLimit = challenge.word.length + ATTEMPTS_MARGIN;

      if (lettersUsed.length === attemptLimit) {
        return endGame(
          `Que pena, você não descobriu a palavra. Mas não deixe de tentar novamente!!!`
        );
      }
    }, 200);
  }, [score, lettersUsed.length]);

  // verificando se challenge existe (se deixar antes pode quebrar a aplicacao)
  if (!challenge) {
    return;
  }

  return (
    <>
      <div className={styles.container}>
        <main>
          <Header
            current={lettersUsed.length}
            max={challenge?.word.length + ATTEMPTS_MARGIN}
            onRestart={handleRestarGame}
          />

          <Tip tip={challenge.tip} />

          <div className={styles.word}>
            {challenge.word.split("").map((letter, index) => {
              const letterUsed = lettersUsed.find(
                (used) => used.value.toUpperCase() === letter.toUpperCase()
              );

              console.log(letterUsed);

              return (
                <Letter
                  key={index}
                  value={letterUsed?.value}
                  color={letterUsed?.correct ? "correct" : "default"}
                />
              );
            })}
          </div>

          <h4>Palpite</h4>
          <div className={styles.guess}>
            <Input
              autoFocus
              maxLength={1}
              placeholder="?"
              value={letter}
              onChange={(e) => setLetter(e.target.value)}
            />
            <Button title="Confirmar" onClick={handleConfirm} />
          </div>

          <LettersUsed data={lettersUsed} />
        </main>
      </div>
    </>
  );
}

export default App;
