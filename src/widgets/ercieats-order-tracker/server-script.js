(function() {

    var ORDER_TABLE =
        'x_1543815_erciea_0_ercieats_order';

    var LOG_TABLE =
        'x_1543815_erciea_0_ai_decision_log';

    data.order = null;
    data.activities = [];
    data.error = '';
    data.searchNumber = '';
    data.searchEmail = '';

    /*
     * 
     */
    if (!input) {
        return;
    }

    var orderNumber =
        String(input.number || '').trim();

    var customerEmail =
        String(input.email || '')
            .trim()
            .toLowerCase();

    data.searchNumber = orderNumber;
    data.searchEmail = customerEmail;

    if (!orderNumber || !customerEmail) {
        data.error =
            'Informe o número do pedido e o e-mail utilizado na compra.';
        return;
    }


    var order = new GlideRecord(ORDER_TABLE);

    if (!order.isValid()) {
        data.error =
            'Não foi possível consultar os pedidos.';
        return;
    }

    order.addQuery('order_id', orderNumber);
    order.addQuery('customer_email', customerEmail);
    order.setLimit(1);
    order.query();

    if (!order.next()) {
        data.error =
            'Pedido ou e-mail não encontrado.';
        return;
    }

    var statusValue =
        String(
            order.getValue('order_status') || ''
        ).toLowerCase();

    var riskValue =
        String(
            order.getValue('risk_level') || ''
        ).toLowerCase();

    var recoveryValue =
        String(
            order.getValue('recovery_status') || ''
        ).toLowerCase();

    var isAtRisk =
        riskValue.indexOf('high') !== -1 ||
        riskValue.indexOf('critical') !== -1;

    var isRecovered =
        recoveryValue.indexOf('recovered') !== -1;

    var isNotRequired =
        recoveryValue.indexOf('not_required') !== -1;

    var isFailed =
        recoveryValue.indexOf('failed') !== -1;

    var isAwaitingApproval =
        recoveryValue.indexOf('approv') !== -1;

    var isRecovering =
        recoveryValue !== '' &&
        !isNotRequired &&
        !isRecovered &&
        !isFailed;

    var isDelivered =
        statusValue.indexOf('delivered') !== -1;

    var isCancelled =
        statusValue.indexOf('cancelled') !== -1;

    data.order = {
        sys_id:
            order.getUniqueValue(),

        order_id:
            order.getValue('order_id'),

        customer_name:
            order.getDisplayValue('customer_name'),

        restaurant:
            order.getDisplayValue('restaurant'),

        order_status:
            order.getDisplayValue('order_status'),

        delay_minutes:
            order.getValue('delay_minutes') || '0',

        risk_level:
            order.getDisplayValue('risk_level'),

        recovery_status:
            order.getDisplayValue('recovery_status'),

        customer_notified:
            order.getValue('customer_notified') === '1',

        human_approval_required:
            order.getValue(
                'human_approval_required'
            ) === '1',

        is_at_risk:
            isAtRisk,

        is_awaiting_approval:
            isAwaitingApproval,

        is_recovering:
            isRecovering,

        is_recovered:
            isRecovered,

        is_delivered:
            isDelivered,

        is_cancelled:
            isCancelled
    };


    data.order.timeline = [
        {
            label: 'Pedido confirmado',
            done: true
        },
        {
            label: 'Restaurante preparando',
            done: !isCancelled
        },
        {
            label: 'Risco identificado',
            done:
                isAtRisk ||
                isRecovering ||
                isRecovered
        },
        {
            label: 'Recuperação iniciada',
            done:
                isRecovering ||
                isRecovered
        },
        {
            label: 'Pedido recuperado',
            done: isRecovered
        },
        {
            label: 'Entrega concluída',
            done: isDelivered
        }
    ];

    var log = new GlideRecord(LOG_TABLE);

    if (!log.isValid()) {
        return;
    }

    log.addQuery(
        'order',
        order.getUniqueValue()
    );

    log.orderByDesc('executed_at');
    log.setLimit(6);
    log.query();

    while (log.next()) {

        data.activities.push({
            agent:
                log.getDisplayValue('agent_name'),

            action:
                log.getDisplayValue(
                    'action_executed'
                ),

            outcome:
                log.getDisplayValue('outcome'),

            executed_at:
                log.getDisplayValue('executed_at')
        });
    }

})();