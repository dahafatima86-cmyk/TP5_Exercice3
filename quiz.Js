function lancerQuiz() {
    const QUESTIONS = [
        ["Quelle est la capitale de la France ?", "Paris"],
        ["Quel est le résultat de 5 + 5 ?", "10"],
        ["Quel est le langage de ce TP ?", "JavaScript"]
    ];

    let score = 0;

    for (let i = 0; i < QUESTIONS.length; i++) {
        let question = QUESTIONS[i][0];
        let reponseCorrecte = QUESTIONS[i][1];
        let reponseUtilisateur = prompt(question);

        if (reponseUtilisateur === reponseCorrecte) {
            alert("Réponse juste");
            score++;
        } else {
            alert("Réponse fausse");
        }
    }

    alert("Vous avez répondu correctement à " + score + " questions sur " + QUESTIONS.length);
}