import { useEffect, useRef } from 'react';
import PropTypes from 'prop-types';

/** Native dialog: focus trapping, Escape and inert background come for free. */
const Modal = ({ labelledBy, onClose, children }) => {
    const ref = useRef(null);

    useEffect(() => {
        const dialog = ref.current;
        dialog.showModal();
        return () => dialog.close();
    }, []);

    return (
        // Clicking the backdrop targets the dialog element itself; Escape covers keyboards.
        <dialog
            ref={ref}
            aria-labelledby={labelledBy}
            onCancel={(event) => {
                event.preventDefault();
                onClose();
            }}
            onClick={(event) => event.target === ref.current && onClose()}
            className="m-auto w-[calc(100%-2rem)] max-w-md animate-pop rounded-2xl border border-slate-700 bg-slate-900 p-0 text-slate-200 shadow-2xl backdrop:bg-slate-950/80 backdrop:backdrop-blur-sm"
        >
            <div className="p-6">{children}</div>
        </dialog>
    );
};

Modal.propTypes = {
    labelledBy: PropTypes.string.isRequired,
    onClose: PropTypes.func.isRequired,
    children: PropTypes.node,
};

export default Modal;
