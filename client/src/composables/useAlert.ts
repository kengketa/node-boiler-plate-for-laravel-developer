import Swal from 'sweetalert2'

const Toast = Swal.mixin({
  toast: true,
  position: 'top-end',
  showConfirmButton: false,
  timer: 3000,
  timerProgressBar: true,
})

const Dialog = Swal.mixin({
  buttonsStyling: false,
  reverseButtons: true,
  customClass: {
    popup: 'rounded-2xl shadow-xl',
    title: 'text-lg font-bold',
    htmlContainer: 'text-sm',
    actions: 'flex gap-2 mt-2',
    cancelButton: 'btn btn-sm btn-ghost',
  },
})

export function useAlert() {
  function success(title: string, message?: string) {
    return Toast.fire({ icon: 'success', title, text: message })
  }

  function error(title: string, message?: string) {
    return Toast.fire({ icon: 'error', title, text: message })
  }

  async function confirm(title: string, message: string): Promise<boolean> {
    const result = await Dialog.fire({
      icon: 'question',
      title,
      text: message,
      showCancelButton: true,
      confirmButtonText: 'Confirm',
      customClass: {
        popup: 'rounded-2xl shadow-xl',
        title: 'text-lg font-bold',
        htmlContainer: 'text-sm',
        actions: 'flex gap-2 mt-2',
        cancelButton: 'btn btn-sm btn-ghost',
        confirmButton: 'btn btn-sm btn-primary',
      },
    })
    return result.isConfirmed
  }

  async function deleteConfirm(title: string, message: string): Promise<boolean> {
    const result = await Dialog.fire({
      icon: 'warning',
      title,
      text: message,
      showCancelButton: true,
      confirmButtonText: 'Delete',
      customClass: {
        popup: 'rounded-2xl shadow-xl',
        title: 'text-lg font-bold',
        htmlContainer: 'text-sm',
        actions: 'flex gap-2 mt-2',
        cancelButton: 'btn btn-sm btn-ghost',
        confirmButton: 'btn btn-sm btn-error',
      },
    })
    return result.isConfirmed
  }

  return { success, error, confirm, deleteConfirm }
}
