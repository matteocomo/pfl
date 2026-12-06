(() => {
    const isConfigured = () => {
        const config = window.PFLFirebaseConfig;
        return Boolean(config?.apiKey && config.projectId && config.appId);
    };

    const provider = {
        app: null,
        auth: null,
        db: null,

        init() {
            if (!isConfigured()) return false;
            if (!window.firebase) throw new Error('Firebase SDK non disponibile');
            this.app = firebase.apps.length ? firebase.app() : firebase.initializeApp(window.PFLFirebaseConfig);
            this.auth = firebase.auth(this.app);
            this.db = firebase.firestore(this.app);
            return true;
        },

        onAuthStateChanged(callback) {
            if (!this.auth) {
                callback(null);
                return () => {};
            }
            return this.auth.onAuthStateChanged(callback);
        },

        async signIn(email, password) {
            await this.auth.signInWithEmailAndPassword(email, password);
        },

        async signOut() {
            await this.auth.signOut();
        },

        async getUserRole() {
            if (!this.auth?.currentUser || !this.db) return null;
            const snapshot = await this.db.collection('roles').doc(this.auth.currentUser.uid).get();
            return snapshot.exists ? snapshot.data().role : null;
        },

        async loadSeason(seasonId = 'pfl-2026') {
            if (!this.db) throw new Error('Firebase non configurato');
            const snapshot = await this.db.collection('seasons').doc(seasonId).get();
            if (!snapshot.exists) throw new Error('Stagione Firebase non trovata');
            return snapshot.data();
        },

        async saveSeason(season) {
            if (!this.db) throw new Error('Firebase non configurato');
            await this.db.collection('seasons').doc(season.season.id).set({
                ...season,
                updatedAt: firebase.firestore.FieldValue.serverTimestamp()
            }, { merge: true });
        },

        subscribeSeason(seasonId, callback) {
            if (!this.db) return () => {};
            return this.db.collection('seasons').doc(seasonId).onSnapshot(
                snapshot => {
                    if (snapshot.exists) callback(snapshot.data());
                },
                error => console.error('Aggiornamento stagione non disponibile:', error)
            );
        }
    };

    window.PFLFirebaseProvider = {
        isConfigured,
        init: () => provider.init(),
        onAuthStateChanged: callback => provider.onAuthStateChanged(callback),
        signIn: (email, password) => provider.signIn(email, password),
        signOut: () => provider.signOut(),
        getUserRole: () => provider.getUserRole(),
        loadSeason: seasonId => provider.loadSeason(seasonId),
        saveSeason: season => provider.saveSeason(season),
        subscribeSeason: (seasonId, callback) => provider.subscribeSeason(seasonId, callback)
    };
})();
