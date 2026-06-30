import { useEffect } from "react";
import type { Launch } from "../launch";
import { createPortal } from "react-dom";
import styles from './PortalModal.module.scss'

interface PortalModalProps {
    launch: Launch | null;
    onClose: () => void;
}

export function PortalModal ({launch, onClose}: PortalModalProps) {
    useEffect(() => {
        if (!launch) return;

        document.body.style.overflow = 'hidden'

        function handleKeyDown (e: KeyboardEvent) {
            if (e.key === 'Escape') onClose();
        }

        document.addEventListener('keydown', handleKeyDown);
        return () => {
            document.removeEventListener('keydown', handleKeyDown);
            document.body.style.overflow = ''
        }

    }, [launch, onClose])

    if (!launch) return null;

    return createPortal(
        <div className={styles.overlay} onClick={onClose}>

            <div className={styles.modal} onClick={(e) => e.stopPropagation()}>

                <div className={styles.header}>
                    <h3>{launch.mission_name}</h3>
                    <button className={styles.closeBtn} onClick={onClose}>x</button>
                </div>

                <div className={styles.content}>
                    {launch.links?.mission_patch && (
                        <div className={styles.imageWrapper}>
                            <img 
                            src={launch.links.mission_patch}
                            alt={launch.mission_name}
                            className={styles.image}/>
                        </div>
                    )}

                    <div className={styles.infoBlock}>
                        <strong>Mission name:</strong>
                        <p>{launch.mission_name }</p>
                    </div>

                    <div className={styles.infoBlock}>
                        <strong>Rocket name:</strong>
                        <p>{launch.rocket?.rocket_name || 'Неизвестная ракета' }</p>
                    </div>

                    <div className={styles.infoBlock}>
                        <strong>Details:</strong>
                        <p>{launch.details || 'Нет информации' }</p>
                    </div>

                </div>

            </div>

        </div>,
        document.body
    )
}