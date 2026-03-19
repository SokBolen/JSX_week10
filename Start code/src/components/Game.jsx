import React from "react";

// ----------------------------------------------------------------------------------------------------------
// HELPER FUNCTIONS
// ----------------------------------------------------------------------------------------------------------

// Generate a random values in the range {min, max}
function getRandomValue(min, max) {
  return Math.floor(Math.random() * (max - min)) + min;
}

// Create an attack log
function createLogAttack(isPlayer, damage) {
  return {
    isPlayer: isPlayer,
    isDamage: true,
    text: ` takes ${damage} damage`,
  };
}

// Create a healing log
function createLogHeal(healing) {
  return {
    isPlayer: true,
    isDamage: false,
    text: ` heal ${healing} life points`,
  };
}

function Game() {
  // ----------------------------------------------------------------------------------------------------------
  // STATES & VARIABLES
  const [playerHealth, setPlayerHealth] = React.useState(100);
  const [monsterHealth, setMonsterHealth] = React.useState(100);
  const [logs, setLogs] = React.useState([]); 
  const [count, setCount] = React.useState(0);
  const [gameOver, setGameOver] = React.useState(false);

React.useEffect(() => {
  if (playerHealth <= 0 || monsterHealth <= 0) {
    setGameOver(true);
  }
}, [playerHealth, monsterHealth]);
  

  // ----------------------------------------------------------------------------------------------------------

  // ----------------------------------------------------------------------------------------------------------
  // BUTTONS EVENT FUNCTIONS

  function clampHealth(value) {
    return Math.max(0, Math.min(100, value));
  }
  
  function handleAttack() {
    const playerDamage = getRandomValue(5, 12);
    const monsterDamage = getRandomValue(5, 12);
    
    if(playerHealth - monsterDamage < 0){
      setPlayerHealth(0);
      setMonsterHealth(prev => clampHealth(prev - playerDamage));
    }else if(monsterHealth - playerDamage < 0){
      setMonsterHealth(0);
      setPlayerHealth(prev => clampHealth(prev - monsterDamage));
    }else {
      setPlayerHealth(prev => clampHealth(prev - monsterDamage));
      setMonsterHealth(prev => clampHealth(prev - playerDamage));
    }

    setLogs(prev => [createLogAttack(true, playerDamage), createLogAttack(false, monsterDamage), ...prev]);
    setCount(prev => prev + 1);
  }

  function specialAttack()  {
    if(count >= 3){
      const playerDamage = getRandomValue(8, 25);
      const monsterDamage = getRandomValue(8, 25); 

      setPlayerHealth (prev => clampHealth(prev - monsterDamage));
      setMonsterHealth(prev => clampHealth(prev - playerDamage));
    
      setLogs(prev => [createLogAttack(true, playerDamage), createLogAttack(false, monsterDamage), ...prev]);
      setCount(0);
    }
  }

  function heal() {
    const playerHeal = getRandomValue(8, 15);
    const monsterDamage = getRandomValue(8, 15);

    let newHealth = playerHealth + playerHeal;
    if (newHealth > 100) newHealth = 100;

    newHealth -= monsterDamage;
    if (newHealth < 0) newHealth = 0;  
    setPlayerHealth(newHealth);
    setLogs(prev => [createLogHeal(playerHeal), createLogAttack(false, monsterDamage), ...prev]);
      
      
    
    
    setCount(prev => prev + 1);
  }

  function killSelf(){
    setPlayerHealth(0);

  }
  // ----------------------------------------------------------------------------------------------------------

  // ----------------------------------------------------------------------------------------------------------
  // JSX FUNCTIONS
  // ----------------------------------------------------------------------------------------------------------
  function renderGameOver() {
    if (!gameOver) return null;

    return (
      <section className="container">
        <h2>Game Over!</h2>
        <h3>{playerHealth <= 0 ? "Monster Won!" : "Player Won!"}</h3>
        <button onClick={() => window.location.reload()}>New Game</button>
      </section>
    );

  }
  // ----------------------------------------------------------------------------------------------------------
  // MAIN  TEMPLATE
  // ----------------------------------------------------------------------------------------------------------
  return <>
  <div>
      <section  className="container">
        <h2>Player Health:</h2>
          <div className="healthbar"> 
            <div className="healthbar__value" style={{width: `${playerHealth}%` }}>{playerHealth}</div>
          </div>
        </section>
        <section  className="container">
          <h2>Monster Health:</h2>
          <div className="healthbar">
            <div className="healthbar__value" style={{ width: `${monsterHealth}%` }}>{monsterHealth}</div>
          </div>
        </section>

        {
          (playerHealth > 0 && monsterHealth>0) ? 
          <section id="controls">
            <button onClick={handleAttack}>Attack</button>
            <button disabled={count < 3} onClick={specialAttack}>Special Attack</button>
            <button onClick={heal}>Heal</button>
            <button onClick={killSelf}>Kill Your Self</button>
          </section> : renderGameOver()
        }

        <section id="log" className="container">
          <h2>Battle logs</h2>
          <ul >
            {logs.map((log, index) => (
              <li key={index} >
                <span className={log.isPlayer ? "log--player" : "log--monster"}>
                  {log.isPlayer ? "Player" : "Monster"}
                </span>
                <span className={log.isDamage ? "log--damage" : "log--heal"}>
                  {log.text}
                </span>
              </li>
            ))}
          </ul>
        </section>
    </div>
  </>;

}

export default Game;
