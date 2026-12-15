const slug = new URLSearchParams(location.search).get('slug') ?? '';
const widget = document.querySelector('[data-goal-widget]');
const status = widget.querySelector('[data-goal-status]');
const content = widget.querySelector('[data-goal-content]');

const money = (cents) => new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
}).format((Number(cents) || 0) / 100);

const update = async () => {
  try {
    const response = await fetch(`/api/creators/${encodeURIComponent(slug)}`, { cache: 'no-store' });
    const payload = await response.json();
    if (!response.ok) throw new Error(payload.error ?? 'Não foi possível carregar a meta.');
    const goal = payload.creator.goal;
    if (!goal) {
      status.textContent = 'Este criador ainda não possui uma meta ativa.';
      content.classList.add('hidden');
      return;
    }

    const target = Number(goal.targetAmountCents);
    const raised = Number(goal.raisedAmountCents);
    const percent = target > 0 ? Math.min(100, Math.floor((raised / target) * 100)) : 0;
    widget.querySelector('[data-goal-creator]').textContent = payload.creator.display_name;
    widget.querySelector('[data-goal-title]').textContent = goal.title;
    widget.querySelector('[data-goal-description]').textContent = goal.description ?? '';
    widget.querySelector('[data-goal-progress]').value = percent;
    widget.querySelector('[data-goal-raised]').textContent = money(raised);
    widget.querySelector('[data-goal-target]').textContent = money(target);
    widget.querySelector('[data-goal-percent]').textContent = `${percent}%`;
    widget.querySelector('[data-goal-remaining]').textContent = `Faltam ${money(Math.max(0, target - raised))}`;
    status.textContent = 'Progresso baseado somente em contribuições pagas confirmadas · atualização a cada 30 segundos';
    content.classList.remove('hidden');
  } catch (error) {
    status.textContent = error instanceof Error ? error.message : 'Widget de meta indisponível.';
  } finally {
    window.setTimeout(update, 30000);
  }
};

if (/^[a-z0-9](?:[a-z0-9-]{1,28}[a-z0-9])$/.test(slug)) {
  update();
} else {
  status.textContent = 'Configure um identificador válido na URL do widget.';
}
