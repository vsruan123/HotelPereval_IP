import { html, render } from "lit-html";

interface ConfirmModalProperties {
    isOpen: boolean;
    title: string;
    message: string;
    onConfirm: () => void;
    onCancel: () => void;
}

export const ConfirmModal = (properties: ConfirmModalProperties, container: HTMLElement) => {
    if (!properties.isOpen) {
        render(html``, container);
        return;
    }

    const template = html`
        <div class="modal d-block" style="background: rgba(0,0,0,0.6)" tabindex="-1">
            <div class="modal-dialog">
                <div class="modal-content shadow-lg">
                    <div class="modal-header border-0">
                        <h5 class="modal-title">${properties.title}</h5>
                        <button type="button" class="btn-close" @click=${properties.onCancel}></button>
                    </div>
                    <div class="modal-body py-2">
                        <p class="mb-0">${properties.message}</p>
                    </div>
                    <div class="modal-footer border-0">
                        <button type="button" class="btn btn-danger px-5" @click=${properties.onConfirm}>ОК</button>
                        <button type="button" class="btn btn-secondary px-4" @click=${properties.onCancel}>
                            Отмена
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;

    render(template, container);
};
