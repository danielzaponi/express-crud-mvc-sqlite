const base_url = 'http://localhost:3000/users/api';
let table;

$(function () {
    const userModal = new bootstrap.Modal(document.getElementById('userModal'));

    table = $('#table').DataTable({
        ajax: base_url,
        columns: [
            { data: 'id' },
            { data: 'name' },
            { data: 'email' },
            { data: 'phone' },
            {
                data: null,
                render: function (data) {
                    return `
                        <button class="btn btn-sm btn-warning btn-edit" data-id="${data.id}">Editar</button>
                        <button class="btn btn-sm btn-danger btn-delete" data-id="${data.id}">Excluir</button>
                    `;
                }
            }
        ],
        responsive: true,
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
        if (!confirm('Confirma exclusão?')) return;
        const id = $(this).data('id');
        $.ajax({
            url: `${base_url}/${id}`,
            type: 'DELETE',
            success: () => table.ajax.reload()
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
                userModal.hide();
                table.ajax.reload();
            },
            error: () => alert('Erro ao salvar')
        });
    });
});