const base_url = 'http://localhost:3000/users/api';
let table;

$(function () {
    const userModal = new bootstrap.Modal(document.getElementById('userModal'));

    table = $('#table').DataTable({
        ajax: base_url,
        responsive: true,
        autoWidth: false,
        processing: true,
        columns: [
            { data: 'name' },
            { data: 'email' },
            { data: 'phone' },
            {
                data: null,
                render: function (data) {
                    return `
                        <button class="btn btn-sm btn-primary btn-edit" data-id="${data.id}">
                            <i class="fas fa-pencil"></i>
                        </button>
                        <button class="btn btn-sm btn-danger btn-delete" data-id="${data.id}">
                            <i class="fas fa-trash"></i>
                        </button>
                    `;
                }
            }
        ],
        language: {
            url: '//cdn.datatables.net/plug-ins/1.13.6/i18n/pt-BR.json'
        }
    });

    $('#btnNew').on('click', () => {
        $('#userForm')[0].reset();
        $('#userId').val('');
        userModal.show();
    });

    $('#btnRefresh').on('click', () => {
        table.ajax.reload(null, false);
    });

    $('#table tbody').on('click', '.btn-edit', function () {
        const id = $(this).data('id');
        $.getJSON(`${base_url}/${id}`, function (data) {
            $('#userId').val(data.id);
            $('#name').val(data.name);
            $('#email').val(data.email);
            $('#phone').val(data.phone);
            userModal.show();
        });
    });

    $('#table tbody').on('click', '.btn-delete', function () {
        const id = $(this).data('id');

        Swal.fire({
            title: 'Confirma exclusão?',
            text: 'Essa ação não pode ser desfeita.',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: 'Sim, excluir',
            cancelButtonText: 'Cancelar',
            customClass: {
                confirmButton: 'btn btn-danger',
                cancelButton: 'btn btn-secondary'
            },
            buttonsStyling: false
        }).then((result) => {
            if (result.isConfirmed) {
                $.ajax({
                    url: `${base_url}/${id}`,
                    type: 'DELETE',
                    success: () => {
                        table.ajax.reload();
                        Swal.fire('Excluído!', 'O usuário foi removido.', 'success');
                    },
                    error: () => {
                        Swal.fire('Erro!', 'Não foi possível excluir.', 'error');
                    }
                });
            }
        });
    });

    $('#userForm').on('submit', function (e) {
        e.preventDefault();
        const id = $('#userId').val();
        const payload = {
            name: $('#name').val(),
            email: $('#email').val(),
            phone: $('#phone').val()
        };

        const method = id ? 'PUT' : 'POST';
        const url = id ? `${base_url}/${id}` : base_url;

        $.ajax({
            url,
            type: method,
            contentType: 'application/json',
            data: JSON.stringify(payload),
            success: () => {
                Swal.fire({
                    toast: true,
                    position: 'top-end',
                    icon: 'success',
                    title: 'Registro salvo com sucesso',
                    showConfirmButton: false,
                    timer: 2000
                }).then(() => {
                    userModal.hide();
                    table.ajax.reload();
                });
            },
            error: () => {
                Swal.fire({
                    icon: 'error',
                    title: 'Erro ao salvar',
                    text: 'Verifique os dados e tente novamente.'
                });
            }
        });
    });
});