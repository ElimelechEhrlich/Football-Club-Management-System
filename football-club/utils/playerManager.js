import { players } from '../data/players.js';

export function getAllPlayers() {
    return players;
}

export const findPlayerById = (id) => {
    return players.find(player => player.id === id);
};

export function createPlayer(name, position, nationality) {
    const player = {
        id: players.length + 1,
        name: name,
        position: position,
        age: age,
        goals: 0,
        assists: 0,
        matches: 0,
        nationality: nationality
    }
    return player
}

export function addPlayer(playerData) {
    players.push(playerData)    
}

export function removePlayer(id) {
    const player_index = players.findIndex(player => player.id === id)
    players.splice(player_index, 1)
}

export function updatePlayer(id, newData) {
    
}

export const findPlayerByName = (name) => {

};