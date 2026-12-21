import styles from './Button.module.css';

export default function Button({ label='Add to cart', style='button', onClick }) {

    return (
        <button type='button' onClick={onClick} className={styles[style]}>{label}</button>
    )
}