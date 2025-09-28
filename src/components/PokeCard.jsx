import React from 'react'
import {useEffect,useState} from 'react'
import { getFullPokedexNumber, getPokedexNumber } from './../utils/index';
import TypeCard from './TypeCard';
import Modal from './Modal';
function PokeCard(props) {
  const {selectedPokemon}=props;
  const [data,setData]=useState(null);
  const [loading,setloading]=useState(false);
  const [skill,setSkill]=useState(null);
  const [loadingSkill,setLoadingSkill]=useState(false);

  const {name,height,abilities,stats,types,moves,sprites}=data||{};
  
  const imgList=Object.keys(sprites||{}).filter(val=>{
      if(!sprites[val]){return false}
      if(['versions','other'].includes(val))return false;
      return true;
    }
  )



  async function fetchMoveData(move,moveUrl){
    if(loadingSkill || !localStorage || !moveUrl){
      return;
    }
    
    let c={};
    if(localStorage.getItem('pokemon-moves')){
      c=JSON.parse(localStorage.getItem('pokemon-moves'));
    }
    if(move in c){
      setSkill(c[move]);
      console.log("found move in cache");
      return;

    }
    try{
      setLoadingSkill(true);
      const res=await fetch(moveUrl);
      const moveData=await res.json();
      console.log("fetched move data ",moveData);
      const description=moveData?.flavor_text_entries?.filter(val=>{
        return val.version_group_name='firered-leafgreen'
      })[0]?.flavor_text;

      const skillData={
        name:move,
        description
      }
      setSkill(skillData);
      c[move]=skillData;
      localStorage.setItem('pokemon-moves',JSON.stringify(c));
    }catch(err){
      console.log(err.message);
    }finally{
      setLoadingSkill(false);
    }

  }


  
  useEffect(()=>{
    if(loading || !localStorage){
      return;
    }
    let cache={};
    if(localStorage.getItem('pokedex')){
      cache=JSON.parse(localStorage.getItem('pokedex'));
    }
    if(selectedPokemon in cache){
      setData(cache[selectedPokemon]);
      console.log("found pokemon in cache");
      return;
    }

    async function fetchPokemonData(){
      setloading(true);
      try{
        const baseURL=("https://pokeapi.co/api/v2/pokemon/"+getPokedexNumber(selectedPokemon));
        // const baseURL=("https://pokeapi.co/api/v2/"+selectedPokemon);
        // const suffix=("pokemon/"+selectedPokemon);
        // const finalURL=(baseURL+suffix);
        // const res=await fetch(finalURL);
        const res=await fetch(baseURL);
        const pokemonData=await res.json();
        setData(pokemonData);
        cache[selectedPokemon]=pokemonData;
        console.log("fetched pokemon from api");
        localStorage.setItem('pokedex',JSON.stringify(cache));
      }catch(err){
        console.error(err.message);
      }finally{
        setloading(false);
      }
    }
    fetchPokemonData();

  },[selectedPokemon]);

  if(loading || !data){
    return (
      <div>
        loading...
      </div>
    )
  }

  


  return (
    <div className='poke-card'>
      {skill && (<Modal handleCloseModal={()=>{setSkill(null)}}>
        <div>
          <h6>Name</h6>
          <h2 className='skill-name'>{skill.name.replaceAll('-',' ')}</h2>
        </div>
        <div>
          <h6>Description</h6>
          <p>{skill.description}</p>
        </div>

      </Modal>)}
      <div>
        <h4>#{getFullPokedexNumber(selectedPokemon)}</h4>
        <h2>{name}</h2>
      </div>
      <div className='type-container'>
        {types && types.map((typeObj,typeIndex)=>{
          return(
            <TypeCard key={typeIndex} type={typeObj?.type?.name}/>
          )

        })}

      </div>
      <img className="default-img" src={"/pokemon/"+getFullPokedexNumber(selectedPokemon)+".png"} alt={`${name}-large-img`} />
      <div className='img-container'>
        {imgList.map((spriteUrl,spriteIndex)=>{
          const imgUrl=sprites[spriteUrl];
          return (
            <img key={spriteIndex} src={imgUrl} alt={`${name}-img-${spriteUrl}`} />
          )
        })}
      </div>
      <h3>stats</h3>
      <div className='stats-card'>
        {stats && stats.map((statObj,statIndex)=>{

          const {stat,base_stat}=statObj;
          return(
            <div key={statIndex} className='stat-item'>
              <p>{stat?.name.replaceAll('-',' ')} :</p>
              <h4>{base_stat}</h4>
            </div>
            
          )

        })}
      </div>
      <h3>moves</h3>
      <div className='pokemon-move-grid'>
        {moves && moves.map((moveObj,moveIndex)=>{
          
          return(
            <button className=' pokemon-move' key={moveIndex} onClick={()=>{
              fetchMoveData(moveObj?.move?.name,moveObj?.move?.url);
            }}>
              <p>{moveObj?.move?.name.replaceAll('-',' ')}</p>
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default PokeCard
