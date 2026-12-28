// ============================================================
// GROUPS - Areas that open together with a key item
// ============================================================
//
// Some generators (Archipelago with fog groups) split the world into groups and say so at the end of the
// scaling text of each area: "tier 4, previously 9, group 2 with Dectus Medallion", or "..., start group".

const COLORS = ['#d8d4c8', '#4ea1f3', '#e06fc0', '#9ccc3c', '#a78bfa', '#ff9d3c'];

/**
 * Parse the group of an area from its scaling text
 * @param {string|null} scaling
 * @returns {{number: number, key: string|null}|null} The group, 0 for the start, or null without groups
 */
export function parseGroup(scaling) {
    const match = /(?:^|, )(?:start group|group (\d+) with (.+))$/.exec(scaling || '');
    if (!match) return null;
    return match[1] ? { number: Number(match[1]), key: match[2] } : { number: 0, key: null };
}

/**
 * @param {number} number
 * @returns {string} CSS color of a group
 */
export function groupColor(number) {
    return number === 0 ? COLORS[0] : COLORS[1 + ((number - 1) % (COLORS.length - 1))];
}

/**
 * Show the given groups in the legend, or hide that part when there are none
 * @param {{number: number, key: string|null}[]} groups - May hold duplicates
 */
export function updateGroupLegend(groups) {
    const container = document.getElementById('legend-groups');
    if (!container) return;
    const byNumber = [...new Map(groups.map(g => [g.number, g])).values()].sort((a, b) => a.number - b.number);
    container.classList.toggle('hidden', byNumber.length === 0);
    container.replaceChildren(
        ...byNumber.map(group => {
            const item = document.createElement('div');
            item.className = 'legend-item';
            const ring = document.createElement('div');
            ring.className = 'legend-node group-ring';
            ring.style.borderColor = groupColor(group.number);
            const label = document.createElement('span');
            label.textContent = group.number === 0 ? 'Start group' : `Group ${group.number}: ${group.key}`;
            item.append(ring, label);
            return item;
        })
    );
}
