import { useState, useEffect, use, memo } from 'react';
import { PlaceholderPattern } from '@/components/ui/placeholder-pattern';
import { DynamicForm } from '@/components/dynamic-form';
import AppLayout from '@/layouts/app-layout';
import { Head } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { ConfirmDeleteDialog } from '@/components/ui/confirm-delete-dialog';
import { useConfirmDelete } from '@/hooks/useConfirmDelete';
import { createAppointmentSchema } from '@/schemas/appointment.schemas';
import { appointmentService } from '@/services/appointment.service';
import { applyTextTransforms, commonTransformRules } from '@/utils/text-transforms';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { ROUTE_TYPES } from '@/constants/routes';
import { type BreadcrumbItem, type SharedData } from '@/types';
import { useAlert } from '@/hooks/useAlert';
// Definición de props que vienen del controller
interface Props {
    appointments?: {
        data: Appointment[];
        meta: {
            current_page: number;
            last_page: number;
            per_page: number;
            total: number;
            from: number;
            to: number;
        };
        links: {
            first: string;
            last: string;
            prev: string | null;
            next: string | null;
        };
    };
    filters?: {
        search: string;
        per_page: number;
    };
}

// Tipo de la entidad Appointment
type Appointment = {
    id: number;
    route_type_id: number;
    agenda?: string;
    chemical_conductor?: string;
    hour: string;
    patient: string;
    transfer?: string;
    notes?: string;
    address?: string;
    transfer_duration?: number;
    created_at?: string;
    updated_at?: string;
};

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
    },
];

export default function Dashboard({ appointments, filters }: Props) {
    const [open, setOpen] = useState(false);
    const [firstLoad, setFirstLoad] = useState(false);
    const [selectedAppointment, setSelectedAppointment] = useState<Appointment | null>(null);
    const onCreate = () => {
        //setSelectedAppointment(null);
        setOpen(true);
        console.log('Create new appointment');
    };
     // Hook para confirmación de eliminación
    const deleteConfirm = useConfirmDelete<Appointment>();
    
    // Estado reactivo para el schema del formulario
    //const [schemaForm, setSchemaForm] = useState(() => createAppointmentSchema({ editMode: !!selectedAppointment }));
    const schemaForm = createAppointmentSchema({ editMode: !!selectedAppointment });

    // ALERT HOOK
    const { getAlert } = useAlert();
    
    // Estado para la lista - inicializar con estructura por defecto si no hay datos
    const [appointmentList, setAppointmentList] = useState(appointments || {
        data: [],
        meta: {
            current_page: 1,
            last_page: 1,
            per_page: 10,
            total: 0,
            from: 0,
            to: 0,
        },
        links: {
            first: '',
            last: '',
            prev: null,
            next: null,
        }
    });

    const handleSubmit = async (values: any) => {
       
    };

     const executeDelete = async (appointment: Appointment) => {
       
    };

    useEffect(() => {
        setFirstLoad(true);
        console.log('useEffect-componentePadre');
    }, []);

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard" />
            <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4 overflow-x-auto">
                <div className="grid auto-rows-min gap-4 md:grid-cols-3">
                    <div className="flex justify-between items-center p-4">
                    <h1 className="text-2xl font-bold">Agenda de Citas</h1>
                    <Button onClick={onCreate} variant="default" size="sm">
                        Crear Ruta
                    </Button>
                </div>
                </div>
               
            </div>
            {firstLoad && (
             <DynamicForm
                    schema={schemaForm}
                    initialValues={selectedAppointment}
                    onSubmit={handleSubmit}
                  />
            )}

             <Dialog open={open} onOpenChange={(v) => {
                setOpen(v);
                //if (!v) setSelectedAppointment(null); // Limpiar selectedAppointment al cerrar
            }}>
                <DialogContent className="!max-w-4xl w-full max-h-[90vh] overflow-y-auto px-6 py-8 sm:px-8 sm:py-10">
                    <DialogTitle>TITULO</DialogTitle>
                    <DialogDescription>
                        {selectedAppointment ? 'Edita los datos de la cita.' : 'Completa el formulario para crear una nueva cita.'}
                    </DialogDescription>
                  
                    
                </DialogContent>
            </Dialog>
             <ConfirmDeleteDialog
                open={deleteConfirm.openDeleteDialog}
                onOpenChange={deleteConfirm.closeDeleteDialog}
                onConfirm={() => deleteConfirm.confirmDelete(executeDelete)}
                entityName="cita"
                isLoading={deleteConfirm.isDeleting}
            />
        </AppLayout>
    );
}
