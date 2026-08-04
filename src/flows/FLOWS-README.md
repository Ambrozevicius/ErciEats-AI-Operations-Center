# Flow Designer

A aplicação utiliza dois Flows para controlar a recuperação dos pedidos.

## Intelligent Order Recovery

![Intelligent Order Recovery](../../docs/images/09-flow-intelligent-order-recovery.png)

É iniciado quando o nível de risco de um pedido muda para **High** ou **Critical**.

Principais ações:

- Atualiza o pedido
- Cria um Recovery Case
- Cria um AI Decision Log
- Verifica se a aprovação humana é obrigatória
- Direciona o pedido para recuperação automática ou aprovação humana

## Complete Human Approved Recovery

![Complete Human Approved Recovery](../../docs/images/08-flow-complete-approved-recovery.png)

É iniciado quando o campo **Approval Status** do Recovery Case muda para **Approved**.

Principais ações:

- Atualiza o pedido para recuperado
- Atualiza o Recovery Case
- Marca o cliente como notificado
- Cria um AI Decision Log
- Registra a atuação do Human Supervisor

> As definições completas dos Flows estão incluídas no Update Set da aplicação.
