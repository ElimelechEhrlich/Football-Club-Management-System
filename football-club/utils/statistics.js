import { players } from '../data/players.js';

export function getTotalGoals() {
    return players.reduce((total, player) => total + player.goals, 0);
}

export function getPlayersByPosition(position) {
    return players.filter(player => player.position === position);
}

export function getTotalAssists() {
    return players.reduce((total, player) => total + player.assists);
}

export const getTopScorer = () => {
    const top_goals = players.reduce((top, player) => { if (player.goals > top) return player.goals; else return top }, 0)
    return players.filter(player => player.goals === top_goals);
};

export function getAverageAge() {
    const all_ages = players.reduce((total, player) => total + player.age, 0)
    const avg_age = all_ages/players.length
    return avg_age.toFixed(1)
}

export function getPlayersByNationality(nationality) {
    return players.filter(player => player.nationality === nationality);
}

export function sortPlayersByGoals() {
    const players_sorted = [...players]
    players_sorted.sort((a, b) => b.goals - a.goals)
    return players_sorted
}

export function getYoungPlayers(maxAge) {
    return players.filter(player => player.age < maxAge);    
}

export function getPlayersWithMinGoals(minGoals) {
    return players.filter(player => player.goals > minGoals);
}

export function calculatePlayerScore(player) {
    const score = (player.goals * 3) + (player.assists * 2)
    return score
}

export function getTop3Scorers() {
    return sortPlayersByGoals().slice(0,3)
}

export function getAllPlayerNames() {
    return players.map(player => player.name)
}


export function getGoalsPerMatch(player) {
    if (player.matches > 0) return (player.goals / player.matches).toFixed(2); else return 0
}

