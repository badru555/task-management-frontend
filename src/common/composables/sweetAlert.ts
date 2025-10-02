import { loadStyle, loadScript } from "@/common/composables/useAssetsLoader";

loadStyle("/adminLTE/plugins/sweetalert2/sweetalert2.min.css");

let sweetAlertFire: any = null;

export const sweetAlert = async (icon: 'success' | 'error' | 'warning' | 'info' | 'question', title: string) => {
  if (!sweetAlertFire) {
    await loadScript("/adminLTE/plugins/sweetalert2/sweetalert2.min.js");
    sweetAlertFire = (window as any).Swal.mixin({
      toast: true,
      position: "top-end",
      showConfirmButton: false,
      timer: 3000,
    });
  }

  sweetAlertFire.fire({
    icon,
    title,
  });
};
