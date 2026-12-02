import { LightningElement, api } from 'lwc';

export default class HierarchyTree extends LightningElement {
    @api items = [
        {
            label: 'Acme Corporation',
            name: 'acme',
            expanded: true,
            items: [
                { label: 'Acme Europe', name: 'acme-europe' },
                { label: 'Acme North America', name: 'acme-north-america' }
            ]
        }
    ];

    handleSelect(event) {
        event.stopPropagation();
        this.dispatchEvent(
            new CustomEvent('nodeselect', {
                detail: { name: event.detail.name }
            })
        );
    }
}