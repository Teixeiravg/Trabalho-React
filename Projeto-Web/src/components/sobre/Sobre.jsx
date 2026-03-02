import './Sobre.css';

export const Sobre = ({categoria}) => {
    return (
        <div id={categoria}>
            <div className='resumo'>
                <h2>
                    Sobre mim
                </h2>

                <p>
                Meu nome é Daniel e eu estudo desenvolvimento web desde janeiro de
                2024. Comecei meus estudos em HTML/CSS e hoje tenho conhecimento
                de diversas tecnologias.
                </p>
            </div>

            <div className='meusConhecimentos'>
                <h2>Meus conhecimentos</h2>
                <ul>
                    <li>HTML</li>
                    <li>CSS</li>
                    <li>JavaScript</li>
                    <li>ReactJS</li>
                </ul>
            </div>
        </div>
    )
}