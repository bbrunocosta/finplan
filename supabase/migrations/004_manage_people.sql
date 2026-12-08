begin;
create function public.manage_workspace_people(w uuid, action text, target text default '') returns jsonb language plpgsql security definer set search_path='' as $$
begin
 if auth.uid() is null or not exists(select 1 from public.workspaces where id=w and owner_id=auth.uid()) then raise exception 'Unauthorized'; end if;
 if action='cancel' then delete from public.workspace_invites where workspace_id=w and email=lower(trim(target));
 elsif action='remove' then
 if target::uuid=auth.uid() then raise exception 'Não é possível remover o proprietário'; end if;
 if exists(select 1 from public.entries e cross join lateral jsonb_array_elements(coalesce(e.data->'shares','[]'::jsonb)) s where e.workspace_id=w and s->>'userId'=target) then raise exception 'Reatribua as despesas deste membro antes de removê-lo'; end if;
 delete from public.workspace_members where workspace_id=w and user_id=target::uuid;
 elsif action<>'list' then raise exception 'Invalid action'; end if;
 return coalesce((select jsonb_agg(email order by email) from public.workspace_invites where workspace_id=w),'[]'::jsonb);
end $$;
revoke all on function public.manage_workspace_people(uuid,text,text) from public;
grant execute on function public.manage_workspace_people(uuid,text,text) to authenticated;
commit;
