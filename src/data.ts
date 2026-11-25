import type { Board, Label, Member } from './types'

export const labels: Label[] = [
  { id: 'design', name: 'Design', color: '#8f7ae5' },
  { id: 'research', name: 'Research', color: '#57b6a2' },
  { id: 'product', name: 'Product', color: '#e58d70' },
  { id: 'content', name: 'Content', color: '#d3a429' },
  { id: 'engineering', name: 'Engineering', color: '#609ac7' },
]

export const members: Member[] = [
  { id: 'maya', name: 'Maya Chen', initials: 'MC', color: '#8f7ae5', online: true },
  { id: 'theo', name: 'Theo Martin', initials: 'TM', color: '#eb9277', online: true },
  { id: 'rina', name: 'Rina Shah', initials: 'RS', color: '#56ad9b', online: true },
  { id: 'jules', name: 'Jules Kim', initials: 'JK', color: '#d5aa37', online: false },
]

export const starterBoard: Board = {
  id: 'launch',
  title: 'Autumn product launch',
  subtitle: 'Bringing the new workspace into the world',
  columns: [
    { id: 'ideas', title: 'Ideas', tint: '#e8e2ff', tasks: [
      { id: 't1', title: 'Explore launch campaign themes', description: 'Collect visual territories and references that feel optimistic, human, and a little unexpected.', labelIds: ['design', 'research'], assigneeIds: ['maya', 'rina'], due: 'Nov 28', comments: 6, attachments: 4, cover: 'violet', priority: 'medium' },
      { id: 't2', title: 'Partner announcement wishlist', description: 'Draft the first set of launch partners and collaboration ideas.', labelIds: ['product'], assigneeIds: ['theo'], due: 'Dec 2', comments: 3, attachments: 0, priority: 'low' },
      { id: 't3', title: 'Community launch moment', description: 'What would make launch day feel participatory?', labelIds: ['research'], assigneeIds: ['rina'], due: '', comments: 2, attachments: 1, priority: 'low' },
    ]},
    { id: 'planned', title: 'Planned', tint: '#dff3ee', tasks: [
      { id: 't4', title: 'Finalize positioning narrative', description: 'Turn research into a clear, memorable story for the campaign.', labelIds: ['product', 'content'], assigneeIds: ['maya', 'theo'], due: 'Nov 26', comments: 12, attachments: 2, priority: 'high' },
      { id: 't5', title: 'Build launch page wireframe', description: 'Responsive structure, proof points, and conversion flow.', labelIds: ['design'], assigneeIds: ['maya'], due: 'Nov 30', comments: 8, attachments: 5, cover: 'coral', priority: 'medium' },
      { id: 't6', title: 'Press kit content outline', description: 'Structure founder note, product facts, and asset checklist.', labelIds: ['content'], assigneeIds: ['jules'], due: 'Dec 3', comments: 1, attachments: 1, priority: 'medium' },
    ]},
    { id: 'progress', title: 'In progress', tint: '#ffeadf', tasks: [
      { id: 't7', title: 'Prototype onboarding story', description: 'Create an interactive walkthrough for the launch demo.', labelIds: ['design', 'engineering'], assigneeIds: ['maya', 'rina'], due: 'Today', comments: 9, attachments: 3, cover: 'blue', priority: 'high' },
      { id: 't8', title: 'Customer quote interviews', description: 'Record short conversations with five early teams.', labelIds: ['research', 'content'], assigneeIds: ['theo'], due: 'Nov 29', comments: 4, attachments: 2, priority: 'medium' },
    ]},
    { id: 'review', title: 'In review', tint: '#fff2c7', tasks: [
      { id: 't9', title: 'Launch motion studies', description: 'Three motion directions for social and web moments.', labelIds: ['design'], assigneeIds: ['maya', 'jules'], due: 'Today', comments: 14, attachments: 6, cover: 'yellow', priority: 'high' },
      { id: 't10', title: 'Analytics event map', description: 'Confirm the launch funnel and tracking names.', labelIds: ['product', 'engineering'], assigneeIds: ['rina'], due: 'Nov 27', comments: 5, attachments: 1, priority: 'medium' },
    ]},
    { id: 'done', title: 'Done', tint: '#dcecf8', tasks: [
      { id: 't11', title: 'Launch audience research', description: 'Synthesis from the audience interviews.', labelIds: ['research'], assigneeIds: ['rina'], due: 'Nov 21', comments: 7, attachments: 2, priority: 'medium' },
      { id: 't12', title: 'Competitive narrative audit', description: 'Review how adjacent products tell their stories.', labelIds: ['research', 'product'], assigneeIds: ['theo'], due: 'Nov 19', comments: 3, attachments: 1, priority: 'low' },
    ]},
  ],
}
