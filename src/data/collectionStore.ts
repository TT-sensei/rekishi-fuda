import { loadState, saveState } from '../storage';

const STORAGE_KEY = 'rekishi_fuda_collection_v1';

interface CollectionData {
  discoveredIds: string[];
}

export class CollectionStore {
  private discovered = new Set<string>();
  private hydrated = false;

  public async hydrate(): Promise<void> {
    if (this.hydrated) return;
    this.hydrated = true;
    try {
      const data = await loadState<CollectionData>(STORAGE_KEY, { discoveredIds: [] });
      if (Array.isArray(data?.discoveredIds)) {
        for (const id of data.discoveredIds) {
          this.discovered.add(id);
        }
      }
    } catch {
      // Fallback to in-memory set
    }
  }

  public isDiscovered(cardId: string): boolean {
    return this.discovered.has(cardId);
  }

  public getCount(): number {
    return this.discovered.size;
  }

  public getDiscoveredIds(): string[] {
    return Array.from(this.discovered);
  }

  /**
   * Marks cards as discovered. Returns the list of newly discovered card IDs (for first-time prompt).
   */
  public recordObtained(cardIds: string[]): string[] {
    const newlyDiscovered: string[] = [];
    for (const id of cardIds) {
      if (!this.discovered.has(id)) {
        this.discovered.add(id);
        newlyDiscovered.push(id);
      }
    }
    if (newlyDiscovered.length > 0) {
      void saveState<CollectionData>(STORAGE_KEY, {
        discoveredIds: Array.from(this.discovered),
      });
    }
    return newlyDiscovered;
  }
}
