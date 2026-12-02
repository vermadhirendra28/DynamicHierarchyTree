import { api, LightningElement } from 'lwc';

export default class HierarchyTreeNode extends LightningElement {
    @api node;
    @api isRoot = false;

    expanded;

    get cardClass() {
        return this.isRoot ? 'card root' : 'card';
    }

    get hasLink() {
        return Boolean(this.node.href && !this.node.disabled);
    }

    get hasChildren() {
        return Boolean(this.node.items?.length);
    }

    get isExpanded() {
        return this.expanded ?? Boolean(this.node.expanded);
    }

    get showChildren() {
        return this.hasChildren && this.isExpanded;
    }

    get toggleIcon() {
        return this.isExpanded ? 'utility:chevrondown' : 'utility:chevronright';
    }

    get toggleLabel() {
        return `${this.isExpanded ? 'Collapse' : 'Expand'} ${this.node.label}`;
    }

    toggleChildren() {
        this.expanded = !this.isExpanded;
    }

    selectNode() {
        this.dispatchEvent(
            new CustomEvent('nodepick', {
                detail: { name: this.node.name },
                bubbles: true,
                composed: true
            })
        );
    }
}