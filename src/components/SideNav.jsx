import React from 'react'
import { useState } from 'react'
import { first151Pokemon, getFullPokedexNumber } from '../utils'



function SideNav(props) {
    const {selectedPokemon,setSelectedPokemon,showSideMenu,handleCloseMenu}=props;
    const [searchValue,setSearchValue]=useState('');
    const filteredPokemon=first151Pokemon.filter((ele,eleIndex)=>{
        if((getFullPokedexNumber(eleIndex)).includes(searchValue))return true;
        if(ele.toLowerCase().includes(searchValue.toLowerCase()))return true;
        return false;

    })
  return (
    <nav className={' '+(showSideMenu?' open':'')}>
        <div className={'header' +(showSideMenu?'open':'')}>
            <button onClick={handleCloseMenu} className='open-nav-button'>
                <i className="fa-solid fa-arrow-left"></i>
            </button>
            <h1 className='text-gradient'>Pokédex</h1>
        </div>
        <input placeholder='e.g 001 or Bulba...' value={searchValue} onChange={(e)=>{
            setSearchValue(e.target.value)
        }}/>

        {filteredPokemon.map((pokemon,pokemonIndex)=>{
            const truepokemonIndex=first151Pokemon.indexOf(pokemon);

            return (
                <button onClick={()=>{setSelectedPokemon(truepokemonIndex); handleCloseMenu()}} key={truepokemonIndex} className={'nav-card'+(truepokemonIndex===selectedPokemon? 'nav-card-selected' :'' ) }>
                    <p>{getFullPokedexNumber(truepokemonIndex)}</p>
                    <p>{pokemon}</p>
                </button>
                
            )
        })}
    </nav>
  )
}

export default SideNav
