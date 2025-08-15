import { useSignal, useTask$ } from '@builder.io/qwik';

/**
 * Hook to copy text to clipboard with reactive state
 * @param initialValue Optional initial text to copy
 */
export function useClipboard(initialValue: string = '') {
    const copied = useSignal(false);

    const copy = async (text: string = initialValue) => {
        try {
            await navigator.clipboard.writeText(text);
            copied.value = true;

            // Reset copied state after 2 seconds
            setTimeout(() => {
                copied.value = false;
            }, 2000);
        } catch (err) {
            console.error('Clipboard copy failed', err);
            copied.value = false;
        }
    };

    return { copied, copy };
}
