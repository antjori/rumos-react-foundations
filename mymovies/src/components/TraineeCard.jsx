const trainee = {
        firstName: 'António',
        lastName: 'Ribeiro',
        city: 'Lisboa',
        previousJob: 'Eng. Software',
        birthYear: 1987,
        knowsJavaScript: false
    };

export const TraineeCard = () => {

    const {firstName, lastName, city, previousJob, birthYear, knowsJavaScript} = trainee;
    const fullName = `${firstName} ${lastName}`;
    const initials = `${firstName[0]}${lastName[0]}`;

    return (
        <article className='card'>
            <h2>{fullName} ({initials})</h2>
            <p className='subtitle'>{new Date().getFullYear() - birthYear} anos - {city} - {previousJob}</p>
            <span className='details'>{knowsJavaScript ? 'Já programa em JavaScript' : 'A aprender JavaScript'}</span>
        </article>
    )
}