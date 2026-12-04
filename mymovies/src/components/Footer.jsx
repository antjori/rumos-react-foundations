const course = {
    name: 'React Foundations',
    provider: 'Rumos',
    sessions: 9,
}

export const Footer = () => {

    const {name, provider, sessions} = course;
    const description = `${name} · ${provider} · ${sessions} sessões`;

    return <footer className="footer">{description}</footer>
}