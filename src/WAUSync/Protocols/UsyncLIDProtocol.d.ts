/* Fynixor Baileys maintained distribution. Upstream notices and license are preserved in LICENSE. */
export class USyncLIDProtocol {
    name: string;
    getQueryElement(): {
        tag: string;
        attrs: {};
    };
    getUserElement(user: any): {
        tag: string;
        attrs: {
            jid: any;
        };
    } | null;
    parser(node: any): any;
}
