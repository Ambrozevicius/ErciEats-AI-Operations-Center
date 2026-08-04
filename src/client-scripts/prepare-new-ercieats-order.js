function onLoad() {

    if (!g_form.isNewRecord()) {
        return;
    }

    /*
     * Creates a readable identifier for the demo.
     */
    if (!g_form.getValue('order_id')) {
        var randomNumber = Math.floor(
    	    1000000 + Math.random() * 9000000
		);

        g_form.setValue(
            'order_id',
            'EAT' + randomNumber
        );
    }

    /*
     * Sets the initial state of a healthy order.
     */
    if (!g_form.getValue('order_status')) {
        g_form.setValue(
            'order_status',
            'in_delivery'
        );
    }

    if (!g_form.getValue('delay_minutes')) {
        g_form.setValue(
            'delay_minutes',
            '5'
        );
    }

    if (!g_form.getValue('restaurant_load')) {
        g_form.setValue(
            'restaurant_load',
            'normal'
        );
    }

    if (!g_form.getValue('courier_availability')) {
        g_form.setValue(
            'courier_availability',
            'normal'
        );
    }

    if (!g_form.getValue('recovery_status')) {
        g_form.setValue(
            'recovery_status',
            'not_required'
        );
    }

    if (!g_form.getValue('compensation_amount')) {
        g_form.setValue(
            'compensation_amount',
            '0'
        );
    }
}