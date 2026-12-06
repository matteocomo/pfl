(() => {
    const ADMIN_DRAFT_KEY = 'pfl-admin-season-draft';
    let seasonProvider = null;

    const getTeamPage = (teamId) => {
        const pages = {
            'pomarance-fc': 'squadra1.html',
            'btd-king-league': 'squadra2.html',
            'fc-invictus': 'squadra3.html',
            'giaguar-king': 'squadra4.html'
        };
        return pages[teamId] || null;
    };

    const getTeamIcon = (teamId) => {
        const icons = {
            'pomarance-fc': 'fas fa-shield-alt',
            'btd-king-league': 'fas fa-city',
            'fc-invictus': 'fas fa-mountain',
            'giaguar-king': 'fas fa-fire'
        };
        return icons[teamId] || 'fas fa-shield-alt';
    };

    const loadStaticSeason = async () => {
        if (seasonProvider?.loadSeason) {
            try {
                return await seasonProvider.loadSeason();
            } catch (error) {
                console.warn('Provider stagionale non disponibile: uso i dati statici.', error);
            }
        }

        const draft = localStorage.getItem(ADMIN_DRAFT_KEY);
        if (draft) {
            try {
                return JSON.parse(draft);
            } catch (error) {
                console.warn('Bozza pannello non valida: uso i dati statici.', error);
            }
        }

        const response = await fetch('data/season-2026.json', { cache: 'no-store' });
        if (!response.ok) throw new Error(`Impossibile caricare i dati 2026: ${response.status}`);
        return response.json();
    };

    const adaptSeasonForPage = (season) => {
        const teamIds = Object.fromEntries(season.teams.map((team, index) => [team.id, index + 1]));

        return {
            teams: season.teams.map(team => ({
                id: teamIds[team.id],
                name: team.name,
                color: team.color,
                icon: getTeamIcon(team.id),
                logo: team.logo,
                page: getTeamPage(team.id)
            })),
            schedule: season.matchdays.map(matchday => ({
                day: `Giornata ${matchday.number}`,
                type: matchday.phase === 'andata' ? 'Andata' : 'Ritorno',
                matches: season.matches
                    .filter(match => match.matchdayId === matchday.id)
                    .map(match => {
                        const home = season.teams.find(team => team.id === match.homeTeamId);
                        const away = season.teams.find(team => team.id === match.awayTeamId);
                        const formatTime = (value) => value.split('T')[1].slice(0, 5);
                        return {
                            home: home.name,
                            away: away.name,
                            date: `${match.startsAt.split('T')[0].split('-').reverse().join('/')} ${formatTime(match.startsAt)} - ${formatTime(match.endsAt)}`,
                            homeScore: match.homeScore,
                            awayScore: match.awayScore
                        };
                    })
            })),
            playerStandings: season.players.map(player => ({
                name: player.name,
                team: teamIds[player.teamId],
                goals: player.goals,
                assists: player.assists,
                yellowCards: player.yellowCards,
                redCards: player.redCards
            }))
        };
    };

    window.PFLDataProvider = {
        registerSeasonProvider(provider) {
            if (!provider || typeof provider.loadSeason !== 'function') {
                throw new Error('Provider stagionale non valido');
            }
            seasonProvider = provider;
        },
        clearSeasonProvider() {
            seasonProvider = null;
        },
        async saveSeason(season) {
            if (seasonProvider?.saveSeason) {
                await seasonProvider.saveSeason(season);
                return;
            }
            localStorage.setItem(ADMIN_DRAFT_KEY, JSON.stringify(season));
        },
        loadStaticSeason,
        adaptSeasonForPage
    };
})();
