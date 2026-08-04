api.controller = function() {

    var c = this;

    c.loading = false;


    c.refresh = function() {

        c.loading = true;

        c.server.get({
            action: 'refresh'
        }).then(

            function(response) {

                c.data = response.data;
                c.loading = false;
            },

            function() {

                c.data.error =
                    'Não foi possível atualizar o centro operacional.';

                c.loading = false;
            }
        );
    };
};