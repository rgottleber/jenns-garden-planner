import type { Flower, UserSelection, FlowersData } from '$lib/types/flowers';

class GardenStore {
  flowers = $state<Flower[]>([]);
  userSelection = $state<UserSelection>({
    hardinessZone: '',
    selectedFlowers: [],
    lastFrostDate: undefined
  });
  loading = $state(false);
  error = $state<string | null>(null);

  async loadFlowers() {
    this.loading = true;
    this.error = null;

    try {
      const response = await fetch('/data/flowers-data.json');
      if (!response.ok) {
        throw new Error('Failed to load flower data');
      }
      const data: FlowersData = await response.json();
      this.flowers = data.flowers;
      console.log(`Loaded ${this.flowers.length} flowers`);
    } catch (err) {
      this.error = err instanceof Error ? err.message : 'Failed to load flowers';
      console.error('Error loading flowers:', err);
    } finally {
      this.loading = false;
    }
  }

  setZone(zone: string, lastFrostDate?: Date) {
    this.userSelection.hardinessZone = zone;
    this.userSelection.lastFrostDate = lastFrostDate;
  }

  addFlower(flowerId: string) {
    if (!this.userSelection.selectedFlowers.includes(flowerId)) {
      this.userSelection.selectedFlowers = [...this.userSelection.selectedFlowers, flowerId];
    }
  }

  removeFlower(flowerId: string) {
    this.userSelection.selectedFlowers = this.userSelection.selectedFlowers.filter(
      id => id !== flowerId
    );
  }

  clearSelection() {
    this.userSelection = {
      hardinessZone: '',
      selectedFlowers: [],
      lastFrostDate: undefined
    };
  }

  get selectedFlowerDetails(): Flower[] {
    return this.userSelection.selectedFlowers
      .map(id => this.flowers.find(f => f.id === id))
      .filter((f): f is Flower => f !== undefined);
  }

  get hasZoneSelected(): boolean {
    return this.userSelection.hardinessZone.length > 0;
  }

  get hasFlowersSelected(): boolean {
    return this.userSelection.selectedFlowers.length > 0;
  }

  get canGenerateGuide(): boolean {
    return this.hasZoneSelected && this.hasFlowersSelected;
  }
}

export const gardenStore = new GardenStore();
