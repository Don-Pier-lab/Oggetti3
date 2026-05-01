let bowling = {
    players: [
        {name: 'Livio', scores: []},
        {name: 'Paola', scores: []},
        {name: 'Filippo', scores: []},
        {name: 'Giuseppe', scores: []}
    ],

    setScores: function() {
        this.players.forEach(player => {
            for (let i = 0; i < 10; i++) {
                player.scores.push(Math.floor(Math.random() * (10 - 1 + 1) + 1));
            }
        });
    },

    setFinalScore: function() {
        this.players.forEach(player => {
            player.finalScore = player.scores.reduce((acc, val) => acc + val, 0);
        });

        this.players.sort((a, b) => b.finalScore - a.finalScore);
    },

    addPlayer: function(nome) {
        let newPlayer = {name: nome, scores: []};
        for (let i = 0; i < 10; i++) {
            newPlayer.scores.push(Math.floor(Math.random() * (10 - 1 + 1) + 1));
        }
        this.players.push(newPlayer);
    },

    getWinner: function() {
        this.setFinalScore();
        console.log(`IL VINCITORE E' ${this.players[0].name} CON UN PUNTEGGIO DI ${this.players[0].finalScore}`);
    },

    getRankings: function() {
        this.setFinalScore();
        console.log(`--- CLASSIFICA FINALE ---`);
        this.players.forEach((player, index) => {
            console.log(`${index + 1}° Posto: ${player.name} - Punti: ${player.finalScore}`);
        });
    }
}

bowling.setScores();
bowling.addPlayer('Pierpaolo');
bowling.setFinalScore();
bowling.getRankings();
bowling.getWinner();