/* Fynixor Baileys maintained distribution. Upstream notices and license are preserved in LICENSE. */
export class USyncDisappearingModeProtocol {
    name: string;
    getQueryElement(): {
        tag: string;
        attrs: {};
    };
    getUserElement(): null;
    parser(node: any): {
        duration: number;
        setAt: Date;
    } | undefined;
}
