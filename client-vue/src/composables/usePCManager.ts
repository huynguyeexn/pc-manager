import { ref, onMounted, onUnmounted } from "vue";
import type { PC } from "../types/pc";

export function usePCManager() {
  const pcs = ref<PC[]>([]);
  const currentPc = ref<Partial<PC>>({
    name: "",
    ip: "",
    mac: "",
    username: "",
    password: "",
    ntfyUrl: "",
  });
  const isEditing = ref(false);
  let statusInterval: number | null = null;

  const fetchPCs = async () => {
    try {
      const response = await fetch("/api/pcs");
      if (response.status === 401) {
        alert("Authentication failed");
        return;
      }
      const data = await response.json();
      pcs.value = data.map((pc: PC) => ({
        ...pc,
        status: pc.status || "checking",
      }));
      pcs.value.forEach((pc) => checkStatus(pc.id));
    } catch (error) {
      console.error("Error fetching PCs:", error);
    }
  };

  const checkStatus = async (id: string) => {
    const pc = pcs.value.find((p) => p.id === id);
    if (!pc) return;

    try {
      const response = await fetch(`/api/pcs/${id}/status`);
      const data = await response.json();
      pc.status = data.online ? "online" : "offline";
    } catch (error) {
      pc.status = "error";
    }
  };

  const handleSave = async () => {
    const url = isEditing.value ? `/api/pcs/${currentPc.value.id}` : "/api/pcs";
    const method = isEditing.value ? "PUT" : "POST";

    try {
      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(currentPc.value),
      });

      if (response.ok) {
        resetForm();
        await fetchPCs();
      } else {
        const errorData = await response.json();
        alert(`Error: ${errorData.error || "Failed to save PC"}`);
      }
    } catch (error) {
      alert("An unexpected error occurred while saving.");
    }
  };

  const deletePC = async (id: string) => {
    if (!confirm("Are you sure you want to remove this computer?")) return;
    try {
      await fetch(`/api/pcs/${id}`, { method: "DELETE" });
      await fetchPCs();
    } catch (error) {
      console.error("Error deleting PC:", error);
    }
  };

  const startEdit = (pc: PC) => {
    currentPc.value = { ...pc };
    isEditing.value = true;
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const resetForm = () => {
    currentPc.value = {
      name: "",
      ip: "",
      mac: "",
      username: "",
      password: "",
      ntfyUrl: "",
    };
    isEditing.value = false;
  };

  const wakePC = async (id: string) => {
    const pc = pcs.value.find((p) => p.id === id);
    if (!pc) return;
    if (!confirm(`Are you sure you want to wake up "${pc.name}"?`)) return;

    try {
      const response = await fetch(`/api/pcs/${id}/wake`, { method: "POST" });
      const data = await response.json();
      alert(data.message || "Wake command sent");
      setTimeout(() => checkStatus(id), 5000);
    } catch (error) {
      alert("Failed to send wake command");
    }
  };

  const shutdownPC = async (id: string) => {
    const pc = pcs.value.find((p) => p.id === id);
    if (!pc) return;
    if (!confirm(`Are you sure you want to shutdown "${pc.name}"?`)) return;

    try {
      const response = await fetch(`/api/pcs/${id}/shutdown`, {
        method: "POST",
      });
      const data = await response.json();
      alert(data.message || "Shutdown command sent");
      setTimeout(() => checkStatus(id), 5000);
    } catch (error) {
      alert("Failed to send shutdown command");
    }
  };

  const testNtfy = async (id: string) => {
    try {
      const response = await fetch(`/api/pcs/${id}/test-ntfy`, {
        method: "POST",
      });
      const data = await response.json();
      alert(data.message || "Test notification sent");
    } catch (error) {
      alert("Failed to send test notification");
    }
  };

  onMounted(() => {
    fetchPCs();
    statusInterval = window.setInterval(() => {
      pcs.value.forEach((pc) => checkStatus(pc.id));
    }, 5000);
  });

  onUnmounted(() => {
    if (statusInterval) clearInterval(statusInterval);
  });

  return {
    pcs,
    currentPc,
    isEditing,
    fetchPCs,
    checkStatus,
    handleSave,
    deletePC,
    startEdit,
    resetForm,
    wakePC,
    shutdownPC,
    testNtfy,
  };
}
