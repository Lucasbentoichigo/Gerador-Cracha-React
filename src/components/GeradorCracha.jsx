import { useState, useRef } from 'react';
import styles from './GeradorCracha.module.css';

function GeradorCracha() {
    const [nome, setNome] = useState('');
    const [cargo, setCargo] = useState('');
    const [foto, setFoto] = useState(null);
    const fileInputRef = useRef(null);

    function handleFileChange(e) {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => setFoto(reader.result);
        reader.readAsDataURL(file);
    }

    function triggerFileSelect() {
        fileInputRef.current && fileInputRef.current.click();
    }

    return (
        <div className={styles.painel}>
            <div className={styles.formulario}>
                <h2>Configurações</h2>

                <label>Nome do Visitante:</label>
                <input
                    type="text"
                    placeholder="Ex: Ana Souza"
                    value={nome}
                    onChange={(e) => setNome(e.target.value)}
                />

                <label>Cargo/Empresa:</label>
                <input
                    type="text"
                    placeholder="Ex: Desenvolvedora"
                    value={cargo}
                    onChange={(e) => setCargo(e.target.value)}
                />

                <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    style={{ display: 'none' }}
                />

                <div className={styles.buttonsRow}>
                    <button type="button" onClick={triggerFileSelect} className={styles.uploadBtn}>
                        Colocar Foto
                    </button>

                    <button
                        onClick={() => {
                            setNome('');
                            setCargo('');
                            setFoto(null);
                        }}>
                        Limpar Tudo
                    </button>
                </div>
            </div>

            <div className={styles.areaCracha}>
                <div className={styles.cracha}>
                    <div className={styles.topo}>
                        <div className={styles.furo}></div>
                        <p>EVENTO TECH 2026</p>
                    </div>

                    <div className={styles.corpo}>
                        {foto ? (
                            <img src={foto} alt="Foto" className={styles.foto} />
                        ) : (
                            <div className={styles.placeholder}>Foto</div>
                        )}

                        <h1 className={styles.nomeExibido}>{nome || 'SEU NOME AQUI'}</h1>
                        <p className={styles.cargoExibido}>{cargo || 'Cargo ou Empresa'}</p>
                    </div>

                    <div className={styles.rodape}>
                        <span>VISITANTE</span>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default GeradorCracha;
