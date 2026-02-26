import { ref, onMounted } from 'vue';
import type { Machine, MachineStatus, MachineType } from '~/types/machine';
import type { Location } from '~/types/location';
import { getLocalItem, setLocalItem } from '~/utils/storage';

const MACHINES_KEY = 'washing-machines';
const LOCATIONS_KEY = 'washing-locations';

const machines = ref<Machine[]>([]);
const locations = ref<Location[]>([]);
const initialized = ref(false);

function seedDemoData() {
  const demoLocations: Location[] = [
    {
      id: 'loc-it-park',
      name: 'IT Park Laundry',
      description: 'Avida Riala Tower 3, Cebu IT Park',
      layoutType: 'grid',
      lat: 10.3296,
      lng: 123.9056
    },
    {
      id: 'loc-ayala',
      name: 'Ayala Center Hub',
      description: 'Basement 2 near Supermarket',
      layoutType: 'grid',
      lat: 10.3173,
      lng: 123.9050
    },
    {
      id: 'loc-sm-city',
      name: 'SM City North Wing',
      description: '2nd Floor Service Area',
      layoutType: 'grid',
      lat: 10.3115,
      lng: 123.9180
    },
    {
      id: 'loc-lapu',
      name: 'Lapu-Lapu City Hub',
      description: 'Mactan Town Center, Lapu-Lapu City',
      layoutType: 'grid',
      lat: 10.3103,
      lng: 123.9493
    },
    {
      id: 'loc-mandaue',
      name: 'Mandaue Service Hub',
      description: 'Near Parkmall, Mandaue City',
      layoutType: 'grid',
      lat: 10.338,
      lng: 123.9416
    }
  ];

  const demoMachines: Machine[] = [
    {
      id: 'm1',
      name: 'Washer 1A',
      locationId: 'loc-it-park',
      position: { x: 0, y: 0 },
      status: 'available',
      type: 'washer'
    },
    {
      id: 'm2',
      name: 'Washer 1B',
      locationId: 'loc-it-park',
      position: { x: 1, y: 0 },
      status: 'in_use',
      type: 'washer'
    },
    {
      id: 'm3',
      name: 'Dryer 1C',
      locationId: 'loc-it-park',
      position: { x: 2, y: 0 },
      status: 'available',
      type: 'dryer'
    },
    {
      id: 'm4',
      name: 'Washer 2A',
      locationId: 'loc-ayala',
      position: { x: 0, y: 0 },
      status: 'offline',
      type: 'washer'
    },
    {
      id: 'm5',
      name: 'Dryer 2B',
      locationId: 'loc-ayala',
      position: { x: 1, y: 0 },
      status: 'available',
      type: 'dryer'
    },
    {
      id: 'm6',
      name: 'Washer A1',
      locationId: 'loc-sm-city',
      position: { x: 0, y: 0 },
      status: 'available',
      type: 'washer'
    },
    {
      id: 'm7',
      name: 'Washer A2',
      locationId: 'loc-sm-city',
      position: { x: 1, y: 0 },
      status: 'in_use',
      type: 'washer'
    },
    {
      id: 'm8',
      name: 'Dryer A3',
      locationId: 'loc-sm-city',
      position: { x: 2, y: 0 },
      status: 'available',
      type: 'dryer'
    },
    {
      id: 'm9',
      name: 'Washer LL-1',
      locationId: 'loc-lapu',
      position: { x: 0, y: 0 },
      status: 'available',
      type: 'washer'
    },
    {
      id: 'm10',
      name: 'Dryer LL-2',
      locationId: 'loc-lapu',
      position: { x: 1, y: 0 },
      status: 'in_use',
      type: 'dryer'
    },
    {
      id: 'm11',
      name: 'Washer MD-1',
      locationId: 'loc-mandaue',
      position: { x: 0, y: 0 },
      status: 'available',
      type: 'washer'
    },
    {
      id: 'm12',
      name: 'Dryer MD-2',
      locationId: 'loc-mandaue',
      position: { x: 1, y: 0 },
      status: 'offline',
      type: 'dryer'
    }
  ];

  machines.value = demoMachines;
  locations.value = demoLocations;
  persist();
}

function persist() {
  setLocalItem(MACHINES_KEY, machines.value);
  setLocalItem(LOCATIONS_KEY, locations.value);
}

function load() {
  const storedMachines = getLocalItem<Machine[]>(MACHINES_KEY, []);
  const storedLocations = getLocalItem<Location[]>(LOCATIONS_KEY, []);

  if (storedMachines.length === 0 || storedLocations.length === 0) {
    seedDemoData();
  } else {
    machines.value = storedMachines;
    locations.value = storedLocations;
  }
}

export function useMachines() {
  if (!initialized.value) {
    if (typeof window !== 'undefined') {
      load();
    }
    initialized.value = true;
  }

  onMounted(() => {
    if (!machines.value.length || !locations.value.length) {
      load();
    }
  });

  const createMachine = (payload: {
    name: string;
    locationId: string | null;
    type: MachineType;
    status?: MachineStatus;
    notes?: string;
  }) => {
    const id = `m-${Date.now()}`;
    const machine: Machine = {
      id,
      name: payload.name,
      locationId: payload.locationId,
      type: payload.type,
      status: payload.status ?? 'available',
      notes: payload.notes
    };
    machines.value.push(machine);
    persist();
    return machine;
  };

  const updateMachine = (id: string, changes: Partial<Omit<Machine, 'id'>>) => {
    const idx = machines.value.findIndex((m) => m.id === id);
    if (idx === -1) return;
    machines.value[idx] = { ...machines.value[idx], ...changes };
    persist();
  };

  const deleteMachine = (id: string) => {
    machines.value = machines.value.filter((m) => m.id !== id);
    persist();
  };

  const setStatus = (id: string, status: MachineStatus) => {
    updateMachine(id, { status });
  };

  const clearAll = () => {
    machines.value = [];
    locations.value = [];
    persist();
  };

  return {
    machines,
    locations,
    seedDemoData,
    createMachine,
    updateMachine,
    deleteMachine,
    setStatus,
    clearAll
  };
}
