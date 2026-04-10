import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { SkipNav } from '../../../../projects/ui-components/src/lib/components/skip-nav/skip-nav';
import { Navbar } from '../../../../projects/ui-components/src/lib/components/navbar/navbar';
import { Button } from '../../../../projects/ui-components/src/lib/components/button/button';
import { AccordionComponent } from '../../../../projects/ui-components/src/lib/components/accordion/accordion';
import { AccordionItemComponent } from '../../../../projects/ui-components/src/lib/components/accordion-item-component/accordion-item-component';
import { TabsComponent } from '../../../../projects/ui-components/src/lib/components/tabs/tabs';
import { TabComponent } from '../../../../projects/ui-components/src/lib/components/tab/tab';
import { DropdownComponent } from '../../../../projects/ui-components/src/lib/components/dropdown/dropdown';
import { InputComponent } from '../../../../projects/ui-components/src/lib/components/form-input/form-input';
import { CheckboxComponent } from '../../../../projects/ui-components/src/lib/components/form-checkbox/form-checkbox';
import { RadioComponent } from '../../../../projects/ui-components/src/lib/components/form-radio/form-radio';
import { FormTextArea } from '../../../../projects/ui-components/src/lib/components/form-text-area/form-text-area';
import { DatepickerComponent } from '../../../../projects/ui-components/src/lib/components/datepicker/datepicker';
import { ModalComponent } from '../../../../projects/ui-components/src/lib/components/modal/modal';
import { TableComponent } from '../../../../projects/ui-components/src/lib/components/table/table';
import { ToastComponent } from '../../../../projects/ui-components/src/lib/components/toast/toast';

@Component({
    selector: 'app-accessibility-demo',
    standalone: true,
    imports: [
        FormsModule,
        SkipNav,
        Navbar,
        Button,
        AccordionComponent,
        AccordionItemComponent,
        TabsComponent,
        TabComponent,
        DropdownComponent,
        InputComponent,
        CheckboxComponent,
        RadioComponent,
        FormTextArea,
        DatepickerComponent,
        ModalComponent,
        TableComponent,
        ToastComponent,
    ],
    templateUrl: './accessibility-demo.html',
    styleUrl: './accessibility-demo.scss',
})
export class AccessibilityDemoComponent {
    // Navbar
    navOptions = [
        { title: 'Home', url: '#main-content' },
        { title: 'Form', url: '#section-form' },
        { title: 'Data', url: '#section-table' },
        { title: 'Notifications', url: '#section-toast' },
    ];

    // Dropdown
    dropdownOptions = ['Option A', 'Option B', 'Option C', 'Option D'];
    selectedDropdown = '';

    // Form fields
    inputName = '';
    inputEmail = '';
    inputPassword = '';
    checkboxTerms = false;
    radioValue = '';
    textareaValue = '';

    radioOptions = [
        { label: 'Male', value: 'male' },
        { label: 'Female', value: 'female' },
        { label: 'Prefer not to say', value: 'prefer_not' },
    ];

    // Modal
    modalOpen = signal(false);

    openModal() {
        this.modalOpen.set(true);
    }

    closeModal() {
        this.modalOpen.set(false);
    }

    // Toast
    toastVisible = signal(false);
    toastMessage = signal('');
    toastType = signal<'info' | 'success' | 'warning' | 'error'>('success');

    showToast(message: string, type: 'info' | 'success' | 'warning' | 'error' = 'success') {
        this.toastMessage.set(message);
        this.toastType.set(type);
        this.toastVisible.set(true);
    }

    // Table
    tableColumns = [
        { key: 'nombre', label: 'Name' },
        { key: 'rol', label: 'Role' },
        { key: 'estado', label: 'Status' },
        { key: 'ingreso', label: 'Join Date' },
    ];

    tableData = [
        { nombre: 'Ana García', rol: 'Administrator', estado: 'Active', ingreso: '2023-01-15' },
        { nombre: 'Carlos López', rol: 'Editor', estado: 'Active', ingreso: '2023-03-22' },
        { nombre: 'Marta Sánchez', rol: 'Viewer', estado: 'Inactive', ingreso: '2022-11-08' },
        { nombre: 'Pedro Ramírez', rol: 'Editor', estado: 'Active', ingreso: '2024-02-01' },
        { nombre: 'Laura Díaz', rol: 'Administrator', estado: 'Active', ingreso: '2021-06-30' },
        { nombre: 'Tomás León', rol: 'Viewer', estado: 'Pending', ingreso: '2024-07-14' },
    ];

    // Submit form
    onSubmit() {
        this.showToast('Form submitted successfully.', 'success');
    }
}
