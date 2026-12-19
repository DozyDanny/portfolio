import { Container } from 'react-bootstrap';
import { Link } from 'react-router-dom';


export default function NotFound() {
    return (
        <main className="not-found-page">
            <Container style={{textAlign: 'left', paddingTop: 40, paddingBottom: 40}}>
                <div className="not-found-page__crocodile" aria-hidden="true">🐊</div>
                <h1>404</h1>
                <h2>Not found</h2>
                <p>Uh oh! DJ Croc couldn&apos;t find that page!</p>
                <p>Maybe it was removed, or maybe it never existed. <Link to="/">Home</Link></p>
            </Container>
            
        </main>
    );
}
