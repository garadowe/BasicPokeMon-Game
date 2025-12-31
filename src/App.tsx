import { useState } from "react";
import "./App.css";
import axios from "axios";

function App() {
  const [poke1, setPoke1] = useState<{
    name: string;
    hp: number;
    species: string;
    attack: number;
    color: string;
  } | null>(null);
  const [poke2, setPoke2] = useState<{
    name: string;
    hp: number;
    species: string;
    attack: number;
    color: string;
  } | null>(null);
  const [winner,setWinner]=useState<string>('')

  const fetchPokeaMon = async () => {
    try {
      const randomId1 = Math.floor(Math.random() * 898 + 1);
      const randomId2 = Math.floor(Math.random() * 898 + 1);

      const [Res1, Res2] = await Promise.all([
        axios.get(`https://pokeapi.co/api/v2/pokemon/${randomId1}`),
        axios.get(`https://pokeapi.co/api/v2/pokemon/${randomId2}`),
      ]);

      type Stat = { base_stat: number; stat: { name: string } };
      const getHP = (stats: Stat[]) =>
        stats.find((s) => s.stat.name === "hp")?.base_stat || 0;

      const getAttack = (stats: Stat[]) =>
        stats.find((s) => s.stat.name === "attack")?.base_stat || 0;

      const [speciesRes1, speciesRes2] = await Promise.all([
        axios.get(Res1.data.species.url),
        axios.get(Res2.data.species.url),
      ]);

      setPoke1({
        name: Res1.data.name,
        hp: getHP(Res1.data.stats),
        species: Res1.data.species.name,
        attack: getAttack(Res1.data.stats),
        color: speciesRes1.data.color.name,
      });

      setPoke2({
        name: Res2.data.name,
        hp: getHP(Res2.data.stats),
        species: Res2.data.species.name,
        attack: getAttack(Res2.data.stats),
        color: speciesRes2.data.color.name,
      });
    } catch (err) {
      console.error(err);
    }
    setWinner('');
  };

  const Fight = () =>{
    if(poke1 && poke2){
      const newPoke1HP = Math.max(poke1.hp - poke2.attack,0);
      const newPoke2HP = Math.max(poke2.hp - poke1.attack ,0);

      setPoke1({...poke1, hp:newPoke1HP})
      setPoke2({...poke2, hp:newPoke2HP})
      if(newPoke1HP ===0 && newPoke2HP ===0){
        setWinner('its a Draw')
      }
      else if (newPoke1HP ===0){
        setWinner(`${poke2.name} wins!`)
      }
      else if (newPoke2HP === 0){
        setWinner(`${poke1.name} Wins!`)
      }
    }
  }

  return (
    <>
      <button
        onClick={fetchPokeaMon}
        className="p-2 m-4 bg-green-500 text-white rounded"
      >
        Get Pokémon Names
      </button>
      <button
        onClick={() => Fight()}
        className="p-2 m-4 bg-green-500 text-white rounded"
      >
        Fight
      </button>

      <div className='flex justify-between items-center border border-red-400 rounded-lg gap-3 p-5 w-full max-w-2xl mx-auto'>
        
        <div style={{color: poke1?.color || 'black'}}>
          <p>Name: {poke1?.name}</p>
          <p>HP: {poke1?.hp}</p>
          <p>Species: {poke1?.species}</p>
          <p>Attack: {poke1?.attack}</p>
          <p>Pokeamon's color: {poke1?.color}</p>
        </div>

        <p className="text-black font-bold">VS</p>

        <div style={{color: poke2?.color || 'black'}}>
          <p>Name: {poke2?.name}</p>
          <p>HP: {poke2?.hp}</p>
          <p>Species: {poke2?.species}</p>
          <p>Attack: {poke2?.attack}</p>
          <p>Pokeamon's color: {poke2?.color}</p>
        </div>
      </div>
      <p>{winner}</p>
    </>
  );
}

export default App;
