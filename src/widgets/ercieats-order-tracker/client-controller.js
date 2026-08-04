api.controller = function() {

    var c = this;

    c.orderNumber =
        c.data.searchNumber || '';

    c.customerEmail =
        c.data.searchEmail || '';

    c.loading = false;

    c.search = function() {

        c.data.error = '';

        if (
            !c.orderNumber ||
            !c.customerEmail
        ) {
            c.data.error =
                'Informe o número do pedido e o e-mail utilizado na compra.';
            return;
        }

        c.loading = true;

        c.server.get({
            number: c.orderNumber,
            email: c.customerEmail
        }).then(
            function(response) {
                c.data = response.data;
                c.loading = false;
            },
            function() {
                c.data.error =
                    'Não foi possível consultar o pedido.';
                c.loading = false;
            }
        );
    };

    c.refresh = function() {
        c.search();
    };

};